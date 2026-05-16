pipeline {
    agent any

    stages {

        stage('Checkout Source Code') {
            steps {
                checkout scm
                echo 'GitHub repository cloned successfully'
            }
        }

        stage('Verify Project Structure') {
            steps {
                sh 'ls'
                sh 'test -f docker-compose.yml'
                sh 'test -f Jenkinsfile'
                echo 'Required DevOps files found'
            }
        }

        stage('CI Pipeline Success') {
            steps {
                echo 'CI/CD Pipeline Executed Successfully'
            }
        }
    }
}