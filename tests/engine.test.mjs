import test from 'node:test';import assert from 'node:assert/strict';import config from '../src/config.mjs';import {evaluate} from '../src/engine.mjs';
test('seed has 2 pass 3 review, delta 50k',()=>{let r=evaluate(config.seed);assert.equal(r.pass,2);assert.equal(r.review,3);assert.equal(r.rows.find(x=>x.id==='T02').delta,50000)});
test('correction updates count',()=>{let x=structuredClone(config.seed);x.recap[1].amount_idr=450000;assert.equal(evaluate(x).pass,3)});
test('duplicate held',()=>{let x=structuredClone(config.seed);x.recap.push(x.recap[0]);assert.notEqual(evaluate(x).rows.find(r=>r.id==='T01').status,'PASS')});
test('missing source row and source reference cannot pass',()=>{let x=structuredClone(config.seed);x.source.shift();x.source[3].document_ref='';let r=evaluate(x);assert.equal(r.rows.find(r=>r.id==='T01').status,'REVIEW');assert.equal(r.rows.find(r=>r.id==='T05').status,'REVIEW')});
test('invalid period rejected',()=>assert.equal(evaluate({...config.seed,period:'2026-99'}).valid,false));
