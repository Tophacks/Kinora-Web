import test from 'node:test';
import assert from 'node:assert/strict';
import {runEnterprise} from '../contract.mjs';
const payload={version:"kinora.enterprise/1",scenario:"communication-practice",user_text:"Hello"};
test('valid payload matches original scripted contract',()=>assert.deepEqual(runEnterprise(payload),{mode:"scripted-demo",reply:"Thanks for explaining. Let's consider the next step."}));
test('invalid field rejected',()=>assert.throws(()=>runEnterprise({...payload,extra:true})));
test('invalid version rejected',()=>assert.throws(()=>runEnterprise({...payload,version:"bad"})));
test('invalid text rejected',()=>{for(const t of ["","   ",null,"x".repeat(1001)])assert.throws(()=>runEnterprise({...payload,user_text:t}));});
