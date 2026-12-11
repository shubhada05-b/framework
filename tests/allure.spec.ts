//report in playwright
//report are of 2 types
//in build report---html,line,list,dot etc
//3rd party report--allure report
/*
installation of allure report::
 1.npm install --save-dev allure-commandline 
 2.npm install --save-dev allure-playwright 
 3.add the allure report inside the playwright config file
   reporter: [['html'],["allure-playwright"]],

   **allure report folder get added automatically when we execute the test case first time
   execute the code 1st time
   post execution allure result folder will created
npm install -D allure-playwright 
In order to open allure report use below command
 npx allure serve allure-results

 //configure history data inside allure,then check all the graph that are display

 now run the below command to capture the history 
 npx allure genrate allure-results --clean-o allure-report 
*/
