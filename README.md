# Personal Portfolio Website on AWS S3 & CloudFront

## Project Overview

This project is a responsive personal portfolio website developed as part of the Cloud Computing & DevOps Internship Task. The website showcases my education, technical skills, projects, and contact information. It is hosted using Amazon S3 Static Website Hosting and delivered securely through Amazon CloudFront (HTTPS).

---

# Developer

**Piyush Raghorte**

* B.Tech in Computer Science and Business Systems
* St. Vincent Pallotti College of Engineering
* Cloud & DevOps Enthusiast

---

# Objective

The objective of this project is to gain practical experience in:

* Building a responsive static website using HTML, CSS, and JavaScript
* Managing source code using Git and GitHub
* Hosting a static website using Amazon S3
* Delivering content securely through Amazon CloudFront
* Understanding the basic workflow of cloud deployment

---

# Technologies Used

## Frontend

* HTML5
* CSS3
* JavaScript

## Cloud Services

* Amazon S3
* Amazon CloudFront

## Version Control

* Git
* GitHub

## Development Tools

* Visual Studio Code
* Live Server

---

# Project Structure

```
portfolio/
│
├── index.html
├── style.css
├── script.js
├── assets/
│
└── README.md
```

---

# Features

* Responsive design for desktop, tablet, and mobile devices
* Modern user interface
* Hero section with introduction
* About section
* Skills section
* Project showcase
* Contact section
* Social media links
* Smooth scrolling navigation
* AWS S3 compatible deployment

---

# Projects

## Artify

Artify is an online marketplace designed to connect artists with buyers through a clean and responsive interface.

**Technologies Used**

* HTML
* CSS
* JavaScript
* Supabase

---

## AI Waste Classification

An image classification application that uses TensorFlow and Convolutional Neural Networks (CNN) to classify different categories of waste.

**Technologies Used**

* Python
* TensorFlow
* Keras
* Streamlit

---

## Cloud Shield

Cloud Shield is a cloud security project concept focused on identifying cloud misconfigurations, monitoring cloud resources, and improving cloud security practices.

**Technologies Used**

* AWS
* Cloud Security
* DevOps Concepts

---

# Local Setup

Clone the repository:

```bash
git clone https://github.com/1029piyush/portfolio-aws-task.git
```

Navigate to the project directory:

```bash
cd portfolio-aws-task
```

Open the project in Visual Studio Code and run the website using the Live Server extension.

---

# AWS Deployment

## Step 1

Create an Amazon S3 bucket with a unique bucket name.

## Step 2

Disable Block Public Access for the bucket.

## Step 3

Enable Static Website Hosting.

Set the index document as:

```
index.html
```

## Step 4

Upload the following files:

* index.html
* style.css
* script.js
* assets folder

## Step 5

Configure the bucket policy to allow public read access.

## Step 6

Create an Amazon CloudFront distribution using the S3 bucket as the origin.

## Step 7

Wait for the deployment to complete and access the website through the CloudFront HTTPS URL.

---

# Live Website

CloudFront URL

```
Add your CloudFront URL here after deployment.
```

---

# GitHub Repository

```
https://github.com/1029piyush/portfolio-aws-task
```

---

# Contact Information

**Email**

```
1029piyush@gmail.com
```

**GitHub**

```
https://github.com/1029piyush
```

**LinkedIn**

```
https://www.linkedin.com/in/piyush-raghorte-6289751ab/
```

---

# Learning Outcomes

Through this project, I gained practical experience in:

* Developing responsive static websites
* Using Git and GitHub for version control
* Hosting static websites on Amazon S3
* Configuring Amazon CloudFront for secure content delivery
* Understanding cloud deployment fundamentals
* Applying basic DevOps deployment practices

---

# License

This project was developed for educational purposes as part of the Cloud Computing & DevOps Internship Program.
