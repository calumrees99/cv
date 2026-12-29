module.exports = {
  name: 'Calum Rees',
  title: 'Senior Platform Engineer',
  facts: {
    'Location': '<a href="https://www.google.com/maps/place/Farnborough/@51.2966381,-0.7580179,17z/data=!3m1!4b1!4m6!3m5!1s0x48742b2c126b03e7:0x287eca87f863216a!8m2!3d51.2966348!4d-0.755443!16s%2Fg%2F12qg393xw?entry=ttu&g_ep=EgoyMDI2MDIyMy4wIKXMDSoASAFQAw%3D%3D"><i class="fa fa-home fact-icon"></i>Farnborough, Hampshire</a>',
    'LinkedIn': `<a href="https://www.linkedin.com/in/calum-rees-263b7a147/"><i class="fa-brands fa-linkedin fact-icon"></i>Calum Rees</a>`,
    'GitHub': `<a href="https://github.com/calumrees99"><i class="fa-brands fa-github fact-icon"></i>calumrees99</a>`,
    'Email': '<a href="mailto:calumrees99@gmail.com"><i class="fa fa-envelope fact-icon"></i>calumrees99@gmail.com</a>'
  },
  introduction: `Senior Platform Engineer with 5 years of experience designing, building and operating cloud platforms across Azure and AWS. Experienced in supporting enterprise platforms serving 250+ services and leading the development of internal developer platforms that standardise infrastructure, CI/CD and developer workflows. Strong focus on platform architecture, infrastructure as code, automation and developer enablement, with experience providing technical leadership across engineering teams.
  `,

  credentials: [
  {
    contents: `
- Azure Solutions Architect Expert (AZ-305)
- Azure Administrator Associate (AZ-104)
- Azure Fundamentals (AZ-900)
- Azure Data Fundamentals (DP-900)
`
  }
],
  skills: [
  'Platform Engineering', 'Internal Developer Platforms', 'Developer Experience', 'Platform Architecture',
  'Azure', 'AWS', 'Infrastructure as Code', 'Terraform', 'Bicep', 'Kubernetes', 'AKS', 'Azure Container Apps',
  'CI/CD', 'GitHub Actions', 'Azure DevOps', 'Docker', 'Observability', 'OpenTelemetry', 'Application Insights', 'AI Agents',
  ],
  positions: [
    {
      title: 'DevOps Engineer @ Datapharm',
      period: 'October 2025 - Present',
      contents: `
- Took a hackathon prototype for a platform orchestrator into production: hardened it, and have owned it since. It now manages around 15 products and 160 repositories as code through YAML manifests, and developers can set up a new Container Apps service from a standard template in about an hour.
- Using the orchestrator to migrate the same estate from Azure DevOps to GitHub as sole engineer: around 160 repositories, each with at least one CI/CD pipeline, across 12 teams, while standardising workflows.
- Defined and rolled out new naming and tagging conventions to improve governance and cost allocation.
- Contributed to a data environment refresh project: extracted, sanitised, and loaded production-like data into non-production environments to improve testing fidelity.
- Instrumented .NET containers with native OpenTelemetry and deployed an OpenTelemetry Collector on Container App environment to stream telemetry to Application Insights.
- Leveraged AI-assisted coding tools (GitHub Copilot and Claude) to accelerate implementation, improve code quality, and increase delivery efficiency.`

    },
    {
      title: 'Azure DevOps Engineer @ BAE Systems Digital Intelligence',
      period: 'August 2023 – October 2025',
      contents: `
- Acting technical lead for around nine months in 2025, filling a vacant role: led and mentored a five-person team across two concurrent projects, and was the first point of contact for technical advice for both the team and the client.
- Acted as the escalation point and the link between the team and delivery/account managers.
- Mentored an apprentice until he could work as the sole engineer on a project, then moved to an advisory role to support him.
- Selected for the BAE Systems High Potential programme for performance and leadership potential.
- Supported a platform hosting 250+ services, providing operational and delivery support.
- Defined and prioritised a backlog of user stories to deliver platform features and reliability improvements.
- Designed and rolled out an Application Insights consolidation strategy, moving from a single instance to workload/product-level insight groups to improve observability and cost control.`
    },
    {
      title: 'Site Reliability Engineer @ MMT Digital',
      period: 'October 2021 - August 2023',
      contents: `
- Completed an intensive 8-week bootcamp covering Azure DevOps, Azure, Kubernetes, Docker, and related platform tooling.
- Supported Kubernetes clusters running ~8 services: implemented cert-manager / Let's Encrypt automated certificate renewals, applied numerous security fixes, and configured Horizontal Pod Autoscaling (HPA).
- AWS/Terraform refactor to deliver a production-ready Kubernetes platform for 50+ services, improving reliability and infrastructure consistency across environments.`
    }
  ],
  projects: [
    {
      header: 'AI Software Factory',
      skills: ['AI Agents', 'Claude Code', 'GitHub Actions', 'Docker', 'Guardrails'],
      contents: `A proof of concept where Claude picks up approved GitHub issues, builds them in an isolated container and opens pull requests. Changes merge automatically only after every required check passes, and changes to the guardrails themselves need human approval. Next step: a temporary environment for each pull request. https://github.com/calumrees99/bookings`
    },
    {
      header: 'Daylog - Nursery Management System',
      skills: ['Microservice', 'Event-Driven Architecture', 'Golang', 'PostgreSQL', 'React'],
      contents: `A nursery management system MvP, where a user can enter fields relating to a childs day at nursery and an admin dashboard where staff can add/edit/remove classrooms, staff and children: https://github.com/calumrees99/daylog`
    },
     {
      header: 'ChocoJump',
      skills: ['Golang ', 'game development'],
      contents: `Developed a simple 2D platformer game using Golang and the Ebiten game engine. https://github.com/calumrees99/chocojump`
    },
    {
      header: 'Terraform Modules',
      skills: ['terraform', 'infrastructure as code'],
      contents: `Developed reusable Terraform modules to standardize infrastructure provisioning and improve deployment consistency across multiple projects. https://github.com/calumrees99/terraform-modules`
    },
  ]
};
