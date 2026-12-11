//hooks in playwright
/*
hooks--its a special method perform to setup and teardown process
//different hooks menthod in playwright
1.test.beforeAll()---it will get executed before any testcase 
    if you have 10Tcs to be executed in file,beforeAll will execute for 1 time
    e.g :: DB connection,Inititaing log

2.test.beforeEach()** ---It will run before every testcase
  if you have 10Tcs  then it will run 10times
  ex:: preconditions ,opening of browser

3.test.afterEach()---it will get executed after every testcase
   ex:: closing of browser

4.test.afterALL()--This will get executed at the end of all testcase
     ex:: report generating ,DB connection termination

Execution order for Hooks

beforeALL  >> beforeEach >>  afterAll >> afterEach

*/

import {test,expect} from '@playwright/test'
 test.beforeEach (async() =>{
    console.log ('Before each')
 })
 test.afterAll (async() =>{
    console.log ('After all')
 })
 test.afterEach (async() =>{
    console.log ('After Each')
 })
 test.beforeAll (async() =>{
    console.log ('Before All')
 })

 test ('tescase1',async()=>{
    console.log('testcase 1 ')
 })

 test ('tescase2',async()=>{
    console.log('testcase 2 ')
 })

 test ('tescase3',async()=>{
    console.log('testcase 3 ')
 })