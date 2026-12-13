# Emoji Guessing Game – Website Deployment on Amazon EC2

## Project Overview

This project demonstrates the deployment of a static web application on **Amazon EC2** using **Ubuntu Server 24.04 LTS** and **Apache HTTP Server**.

The application hosted is an interactive **Emoji Guessing Game**, developed using HTML, CSS, and JavaScript. The website files were transferred from a local Windows system to the EC2 Linux instance using WinSCP and made accessible over the internet through the instance's public IPv4 address.

The project provides practical experience in cloud server provisioning, Linux administration, web server configuration, file transfer, and website deployment.

## Technologies and Tools

| Technology / Tool | Purpose |
|---|---|
| Amazon EC2 | Cloud-based virtual server |
| Ubuntu Server 24.04 LTS | Server operating system |
| Apache HTTP Server | Hosting and serving the website |
| HTML5 | Webpage structure |
| CSS3 | Website styling and layout |
| JavaScript | Game functionality and interactivity |
| PuTTY | Remote server access through SSH |
| WinSCP | Secure file transfer using SFTP |
| curl | HTTP response and resource verification |

## Project Structure

```text
website-deployment-on-amazon-ec2/
│
├── index.html
├── style.css
├── script.js
├── icon.jpg
│
├── screenshots/
│   ├── apache-working-1.png
│   ├── apache-working-2.png
│   ├── deployment-output-1.png
│   ├── deployment-output-2.png
│   ├── deployment-output-3.png
│   └── ec2-virtual-machine.png
│
├── README.md
└── .gitignore
```

## AWS Deployment Architecture

The website is hosted on an Ubuntu-based Amazon EC2 instance using Apache HTTP Server.

```text
          User / Web Browser
                  |
                  | HTTP Request (Port 80)
                  |
                  v
          Amazon EC2 Instance
                  |
                  v
           Ubuntu Server
                  |
                  v
          Apache HTTP Server
                  |
                  v
             /var/www/html/
                  |
          +-------+-------+
          |       |       |
          v       v       v
       HTML     CSS   JavaScript
          |
          v
     Emoji Guessing Game
```

## Implementation Steps

### 1. EC2 Instance Provisioning
- Launched an Amazon EC2 instance with Ubuntu Server 24.04 LTS.
- Configured a key pair for secure SSH access.
- Configured the security group to allow SSH access and HTTP traffic on port 80.

### 2. Remote Server Connection
- Connected to the Ubuntu instance using PuTTY through SSH.
- Established an SFTP connection using WinSCP for website file transfer.

### 3. Apache Installation and Configuration

Updated the Ubuntu package index and installed Apache HTTP Server.

```bash
sudo apt update
sudo apt install apache2 -y
```

Started and enabled the Apache service.

```bash
sudo systemctl start apache2
sudo systemctl enable apache2
sudo systemctl status apache2
```

### 4. Website File Transfer
- Transferred the Emoji Guessing Game files from the Windows system to the EC2 instance using WinSCP.
- Placed the website files inside Apache's default document root:

```text
/var/www/html/
```

- Addressed file ownership and permission issues to complete the transfer.

### 5. Website Deployment
- Configured Apache to serve the uploaded website.
- Accessed the application through the EC2 instance's public IPv4 address using a web browser.

## Testing and Verification

The deployment was verified using the following commands:

**Check Apache service status**
```bash
sudo systemctl status apache2
```

**Verify the website's HTTP response**
```bash
curl -I http://localhost
```

**Verify CSS and JavaScript resources**
```bash
curl -I http://localhost/style.css
curl -I http://localhost/script.js
```

**Browser testing**

Accessed the website using:

```text
http://<EC2-PUBLIC-IP>/
```

The website was successfully loaded through the EC2 public IPv4 address, and its supporting resources were served by Apache.

## Challenges and Solutions

| Challenge | Resolution |
|---|---|
| Permission denied during WinSCP file transfer | Adjusted ownership of the Apache document root to allow file uploads. |
| Website resource verification | Used curl to verify HTTP responses for the HTML, CSS, and JavaScript files. |
| Remote server administration | Established SSH connectivity using PuTTY and SFTP connectivity using WinSCP. |

## Key Learning Outcomes

Through this project, practical experience was gained in:

- Provisioning and accessing AWS EC2 instances.
- Basic Ubuntu Linux server administration.
- Installing and managing Apache HTTP Server.
- Understanding Apache document root configuration.
- Secure file transfer using SFTP.
- Linux file ownership and permission management.
- HTTP connectivity and troubleshooting.
- Hosting and accessing a static website on a cloud server.

## Project Outcome

Successfully deployed the Emoji Guessing Game on an AWS EC2 instance using Ubuntu Server and Apache HTTP Server.

The application was accessible through the instance's public IPv4 address, demonstrating a working end-to-end static website deployment on AWS.

## Acknowledgement

This project was completed as part of practical cloud computing and infrastructure deployment training, with a focus on gaining hands-on experience in AWS, Linux server administration, and web hosting.
