pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Docker') {
            steps {
                sh 'docker --version'
            }
        }

        stage('Verify Docker Compose') {
            steps {
                sh 'docker compose version'
            }
        }

        stage('Pipeline Success') {
            steps {
                echo 'CI/CD Pipeline Executed Successfully'
            }
        }
    }
}