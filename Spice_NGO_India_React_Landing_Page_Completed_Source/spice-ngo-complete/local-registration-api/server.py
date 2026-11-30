#!/usr/bin/env python3
"""Local registration HTTP endpoint; stores records in a local SQLite database."""
import json, os, re, sqlite3, uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

DB = Path(__file__).with_name('registrations.sqlite3')

def initialize():
    with sqlite3.connect(DB) as con:
        con.execute('CREATE TABLE IF NOT EXISTS registrations (id TEXT PRIMARY KEY, full_name TEXT NOT NULL, email TEXT UNIQUE NOT NULL, phone TEXT, consent INTEGER NOT NULL, received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)')

class Handler(BaseHTTPRequestHandler):
    def headers_for(self, status):
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Access-Control-Allow-Origin','http://localhost:5173')
        self.send_header('Access-Control-Allow-Methods','POST, GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers','Content-Type')
        self.end_headers()
    def send_json(self,status,body):
        self.headers_for(status)
        self.wfile.write(json.dumps(body).encode('utf-8'))
    def do_OPTIONS(self):self.headers_for(204)
    def do_GET(self):
        if self.path == '/health': self.send_json(200,{'ok':True,'service':'registration-api'});return
        self.send_json(404,{'ok':False,'error':'not_found'})
    def do_POST(self):
        if self.path != '/api/register': self.send_json(404,{'ok':False,'error':'not_found'});return
        try:
            raw=self.rfile.read(min(int(self.headers.get('Content-Length','0')),8193))
            if len(raw)>8192: self.send_json(413,{'ok':False,'error':'request_too_large'});return
            value=json.loads(raw)
            if not isinstance(value,dict):raise ValueError('expected object')
        except (json.JSONDecodeError,ValueError):self.send_json(400,{'ok':False,'error':'invalid_json'});return
        name=str(value.get('full_name','')).strip();email=str(value.get('email','')).strip().lower();phone=str(value.get('phone','')).strip();consent=value.get('consent')
        errors=[]
        if not 2<=len(name)<=80:errors.append('full_name')
        if len(email)>254 or not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',email):errors.append('email')
        if phone and not re.fullmatch(r'\+?[0-9]{10,15}',phone):errors.append('phone')
        if consent is not True:errors.append('consent')
        if errors:self.send_json(422,{'ok':False,'error':'validation_failed','fields':errors});return
        reg='REG-'+uuid.uuid4().hex[:10].upper()
        try:
            with sqlite3.connect(DB) as con:
                con.execute('INSERT INTO registrations (id,full_name,email,phone,consent) VALUES (?,?,?,?,?)',(reg,name,email,phone,1))
        except sqlite3.IntegrityError:self.send_json(409,{'ok':False,'error':'duplicate_email'});return
        self.send_json(201,{'ok':True,'registration_id':reg,'message':'Thank you — your interest has been received.'})

if __name__=='__main__':
    initialize()
    port=int(os.environ.get('PORT','8765'))
    print(f'Listening on http://localhost:{port}',flush=True)
    ThreadingHTTPServer(('127.0.0.1',port),Handler).serve_forever()
