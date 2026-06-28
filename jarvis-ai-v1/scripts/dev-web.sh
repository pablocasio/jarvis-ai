#!/bin/bash
cd "$(dirname "$0")/../apps/web"
npm install
npm run dev -- --host 0.0.0.0
