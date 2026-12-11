/*

Github/bitbucket/gitlab --All these are used for version control and CI/CD pipelines.
Version control is used to manage the source code and track changes made to the codebase.
 CI/CD pipelines are used to automate the build, test, and deployment processes.

>> You need to install the git inside the system.
>> Create an account in github/bitbucket/gitlab.


// When there is no repository is created. 
1. Login into github >> create a new repository 
2. Open the terminal in vs code 
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/shubhada05-b/Framework.git
git push -u origin main

// When there is already a repository is created.

1. clone the repository inside your local system. 
  git clone <repository_url>
  git clone https://github.com/roy95robin/BFPWJS02FRAMEWORK.git
2. After clone is done, we need to install some dependencies inside the project.
  npm install
  npm init playwright@latest
3. Now we have make some changes to the code 
    ** we will never push the code directly to the main/master branch
  ** I will have to create the local branch and push the code to the remote/local branch.
4. create the new local branch and switch to that branch.
    git checkout -b <branch_name>
    git checkout -b TestBranch02
5. check if you're on the local branch or not.
    git branch
6. Git status >> to check the changes made to the codebase.
7. git add . 
8. git commit -m "commit message"
9. git push // you might see an up stream errot. we need to set the upstream path. 
after line 9 suggestion command will be shown in the terminal.
use the command to push the coe to the remote branch.


*/