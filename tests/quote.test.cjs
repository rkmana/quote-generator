'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const {quotes,categories,nextQuote,savedIds,sharingUrl,textFor} = require('../script.js');

test('the bundled quote collection is complete and categorical',()=>{
  assert.equal(quotes.length,28);
  assert.equal(new Set(quotes.map(q=>q.id)).size,28);
  assert.equal(new Set(quotes.map(q=>q.text)).size,28);
  for(const category of categories.slice(1)) assert.ok(quotes.filter(q=>q.category===category).length>=5);
});
test('shuffle is always in category and avoids immediately repeating',()=>{
  for(const current of quotes) for(const category of categories) for(const n of [0,.5,.999999]){
    const next=nextQuote(category,current.id,()=>n);
    assert.notEqual(next.id,current.id);
    if(category!=='all')assert.equal(next.category,category);
  }
});
test('saved collection tolerates corrupt, duplicate, and stale storage',()=>{
  assert.deepEqual(savedIds('{bad'),[]);
  assert.deepEqual(savedIds(null),[]);
  assert.deepEqual(savedIds('{"key":"bad"}'),[]);
  assert.deepEqual(savedIds('["sh-2","none","sh-2","sh-1",4]'),['sh-2','sh-1']);
});
test('the share link safely encodes punctuation and quotation text',()=>{
  const q={text:'Do less & notice more? # quiet.'}, u=new URL(sharingUrl(q));
  assert.equal(u.origin,'https://twitter.com');
  assert.equal(u.pathname,'/intent/tweet');
  assert.equal(u.searchParams.get('text'),textFor(q));
  assert.equal(u.hash,'');
});
