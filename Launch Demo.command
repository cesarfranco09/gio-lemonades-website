#!/bin/bash
# Double-click to launch Miahs' Fresh Lemonade on http://localhost:5173
cd "$(dirname "$0")"
open "http://localhost:5173"
npm run dev
