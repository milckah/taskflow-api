# Week 1 network investigation

| Request | Method | Status | Content-Type | Response body |
|---|---|---|---|---|
| / | GET | 200 OK | application/json |{
    "message": "HELLO, Welcome to TaskFlow API",
    "status": "running"
} |
| /health | GET | 200 OK | application/json | {"status":"ok"} |
| /nope | GET | 404 Not Found | application/json | {"error":"Not Found","message":"Route GET /nope does not exist"} |

## What I learned
A 200 status means the request worked, and 404 means the route was not found.
/nope gave a 404 because my server has no route with that name.