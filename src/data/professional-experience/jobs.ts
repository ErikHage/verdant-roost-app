import { logos, type Employer } from './employers';

/** The Full Time Jobs section, newest first start first */
export const jobs: Employer[] = [
  {
    name: 'LMAX Group',
    logo: `${logos}/lmax_logo.jpg`,
    roles: [{ title: 'Senior Software Developer', start: '2023-06' }],
    summary: [
      [
        'A global financial technology company which operates multiple institutional execution ' +
          'venues for electronic foreign exchange (FX) and cryptocurrency trading.',
      ],
    ],
    projects: [
      {
        name: 'Continuous Linked Settlement (CLS) for Currency Instruments',
        summary: [
          [
            'CLS is an industry initiative to eliminate the settlement risk in foreign exchange ' +
              'transactions. By settling trades immediately you reduce risk of one of the ' +
              'parties defaulting. This project focused on allowing currency instruments to be ' +
              'marked as eligible for CLS if both settlement parties had such a relationship in ' +
              'place. In such cases those trades could be excluded from daily risk calculations, ' +
              'allowing for a trading member to complete a greater number of trades before ' +
              'hitting their risk limit.',
          ],
        ],
        skills: ['VueJS', 'Java', 'MySQL'],
      },
      {
        name: 'Market Data Feed Performance Testing',
        summary: [
          [
            'Increased the performance of market data. Found bottlenecks using profiling and ' +
              'benchmarking of the market data feed. Used a probe to stream FIX messages to a ' +
              'separate process and used histograms to calculate inter-message timing ' +
              'statistics. Added these latency results to a performance tracker UI to have a ' +
              'real-time view of the effects of code changes on the latency.',
          ],
        ],
        skills: ['VueJS', 'Java'],
      },
      {
        name: 'Cryptocurrency Custodian Portal',
        summary: [
          [
            "Adding features and expanding testing for LMAX's cryptocurrency custodian portal. " +
              'The portal is three interfaces, divided by platform, member, and customer. Each ' +
              "has its own set of features focused toward LMAX's operations team, clients, and " +
              'individual users. Each interface has its own separate API gateway that share a ' +
              'collection of backend services.',
          ],
        ],
        skills: ['VueJS', 'Java', 'MySQL', 'gRPC'],
      },
      {
        name: 'WalletConnect',
        summary: [
          [
            'WalletConnect is a protocol that enables digital wallets and DApps to connect. Our ' +
              'goal is to allow holders of Pyth on the LMAX Custodian to vote in governance.',
          ],
        ],
        skills: ['VueJS', 'Java'],
      },
      {
        name: 'Price Check Venue',
        summary: [
          [
            'A separate venue within the exchange that is configured for price check (last look) ' +
              'functionality. Makers provide quotes to the execution venue instead of firm ' +
              'pricing. This allows makers to reject matches or execute a trade.',
          ],
        ],
        skills: ['Java'],
      },
      {
        name: 'Ethereum Custody',
        summary: [
          [
            'Adding support for Ethereum custody. Required spinning up an Ethereum node, writing ' +
              'a monitor to watch for contract creation and transactions in tracked addresses. ' +
              'Initially support Eth native and ERC20 tokens.',
          ],
        ],
        skills: ['Java', 'MySQL'],
      },
      {
        name: 'Algo Orders - TWAP',
        summary: [
          [
            'Time Weighted Average Price spreads an order out into a number of smaller orders ' +
              'over a given time period.',
          ],
        ],
        skills: ['Java'],
      },
      {
        name: 'Vault Security',
        summary: [
          [
            'Adding addresses protected by vault level security policies to the cryptocurrency ' +
              'custodian. Give the users the ability to balance funds between cold and vault ' +
              'addresses.',
          ],
        ],
        skills: ['Java', 'VueJS', 'MySQL'],
      },
      {
        name: 'Cryptocurrency Wallets',
        summary: [
          [
            'Adding the concept of a group of addresses that can re-balance funds between ' +
              'addresses in the group, beholden to security policies.',
          ],
        ],
        skills: ['Java', 'VueJS', 'MySQL'],
      },
      {
        name: 'gRPC Interface Code Generation',
        summary: [
          [
            'Make use of an annotation processor to generate gRPC services and clients for ' +
              'communication between backend services. The goal being to replace .proto files ' +
              'with compile time generation of implementations.',
          ],
        ],
        skills: ['Java', 'gRPC'],
      },
      {
        name: 'Warm Security',
        summary: [
          [
            'Adding addresses protected by warm level security policies to the cryptocurrency ' +
              'custodian. Give the users the ability to balance funds between related (same ' +
              'wallet) addresses.',
          ],
        ],
        skills: ['Java', 'MySQL', 'VueJS'],
      },
      {
        name: 'Cursor Based Pagination Framework',
        summary: [
          [
            'A full stack framework for cursor based pagination. Includes a custom Vue component ' +
              'with functionality for paging through cursored APIs, and test helpers for ' +
              'verifying records across pages.',
          ],
        ],
        skills: ['Java', 'MySQL', 'VueJS'],
      },
      {
        name: 'Policy Engine',
        summary: [
          [
            'A service for defining and enforcing security policies. Provides the ability to ' +
              'require role based approvals for user actions.',
          ],
        ],
        skills: ['Java', 'MySQL', 'VueJS'],
      },
      {
        name: 'Single Sig Blockchain Addresses',
        summary: [
          [
            'The initial implementation of addresses for custodian required multiple signatures ' +
              'to transfer funds. This ended up more costly than the business expected, so we ' +
              'added support for single signature (hot) addresses.',
          ],
        ],
        skills: ['Java', 'MySQL', 'VueJS'],
      },
      {
        name: 'Blockchain Staking',
        summary: [
          [
            'Built out the functionality for ops to stake funds on a blockchain. This allows the ' +
              'staked funds to accrue resources that can be used to reduce or eliminate the cost ' +
              'of blockchain transactions.',
          ],
        ],
        skills: ['Java', 'MySQL', 'VueJS'],
      },
      {
        name: 'Tron Blockchain Delegation',
        summary: [
          [
            'Built out the functionality for ops to delegate accrued resources from staked funds ' +
              'on the Tron blockchain. This allows for addresses used for staking funds to ' +
              'delegate their resources to other addresses in real time. One use case is for ' +
              'automatic sweeping of funds off of HOT addresses and into COLD addresses for ' +
              'increased security.',
          ],
        ],
        skills: ['Java', 'MySQL', 'VueJS'],
      },
    ],
  },
  {
    name: 'Automated Mining Operations Software',
    logo: `${logos}/amos_logo.jpg`,
    roles: [{ title: 'Founding Engineer', start: '2022-05', end: '2023-04' }],
    summary: [
      [
        'Startup focused on developing applications to help mining companies meet their MSHA ' +
          'regulatory requirements. First releases were focused on workplace safety and ' +
          'equipment training.',
      ],
    ],
    projects: [
      {
        name: 'AMOS Mobile Solution',
        summary: [
          [
            'Designed and bootstrapped a new mobile application for mines and quarries, focusing ' +
              'on critical regulatory functions such as tracking operator training and daily ' +
              'equipment inspections.',
          ],
        ],
        skills: ['Golang', 'Dart', 'Flutter', 'Postgres', 'SQLite'],
      },
      {
        name: 'CI/CD Pipeline in GCP',
        summary: [
          [
            'Configured and maintained GitLab CI/CD pipeline to build, version, test, deploy, ' +
              'and conditionally promote services through three environments.',
          ],
        ],
        skills: ['GCP', 'Docker'],
      },
      {
        name: 'Supporting Frameworks',
        summary: [
          [
            'Bootstrapped multiple supporting frameworks for the team, including database ' +
              'migrations on both the server-side and mobile app, error handling, logging, and ' +
              'the initial OAS documentation.',
          ],
        ],
        skills: ['Golang', 'Dart', 'Postgres'],
      },
      {
        name: 'MSHA Statistics Dashboard',
        summary: [
          [
            "Created backend for React web app that enables users to query MSHA's weekly data " +
              'and compare violations and other safety statistics across comparison sets ' +
              'configured by the user.',
          ],
        ],
        skills: ['Golang', 'GCP', 'Postgres'],
      },
      {
        name: 'Mobile App Data Synchronization',
        summary: [
          [
            'Designed and implemented data synchronization between the mobile app and backend ' +
              'server via an offline queue to ensure seamless coordination between users working ' +
              'at the same site.',
          ],
        ],
        skills: ['Golang', 'Dart', 'SQLite', 'Postgres'],
      },
      {
        name: 'Firebase Push Notifications',
        summary: [
          [
            'Incorporated Firebase push notifications to alert users of dangerous conditions and ' +
              'upcoming regulatory deadlines and to trigger background processes in the mobile ' +
              'application.',
          ],
        ],
        skills: ['Golang', 'Dart', 'Firebase', 'Postgres'],
      },
      {
        name: 'User Admin Console',
        summary: [
          [
            "Developed backend of a console for clients' safety officers to configure their " +
              'user, training, and inspection data. Ability to generate PDF documents from ' +
              'existing inspection and training data.',
          ],
        ],
        skills: ['Golang', 'Postgres'],
      },
      {
        name: 'Device Debugging',
        summary: [
          [
            'Engineers supporting the mobile app need to be able to see the logs and current ' +
              'state of the database on the device. We have added a method for users to push ' +
              "their device's logs to our servers, where we can read them at our leisure. We've " +
              'also added a way to directly upload the database to our Google Cloud Storage, as ' +
              'those files are too large to do it via API on our backend servers. We use a ' +
              'signed URL, which is a pre-authenticated URL generated to upload a file to a ' +
              'specific location in cloud storage. The signed URL is sent to the device, which ' +
              'then uses it to upload the database file.',
          ],
        ],
        skills: ['Golang', 'GCP', 'Dart', 'JavaScript'],
      },
    ],
  },
  {
    name: 'Automatic Data Processing / Lifion',
    logo: `${logos}/lifion_logo.png`,
    roles: [
      { title: 'Senior Software Engineer', start: '2019-09', end: '2022-05' },
      { title: 'Software Engineer', start: '2017-10', end: '2019-09' },
    ],
    summary: [
      [
        'As a member of the Lifion Identity Management team, I was responsible for security of ' +
          'user accounts, authentication, federation, and session resolution for a large ' +
          'metadata driven human resources platform.',
      ],
    ],
    projects: [
      {
        name: 'Impersonation',
        summary: [
          [
            'Implemented impersonation functionality, allowing support team members to act as ' +
              'specific users, which led to a large reduction in issue resolution time and ' +
              'faster bug fix turnaround.',
          ],
        ],
        skills: ['NodeJS', 'MySQL', 'DynamoDB'],
      },
      {
        name: 'Multi-Factor Authentication',
        summary: [
          [
            'Developed email, SMS, and voice call mechanisms to step up users to a higher level ' +
              'of assurance. Implemented access control based on level of assurance, providing ' +
              'higher security for sensitive data.',
          ],
        ],
        skills: ['NodeJS', 'MySQL', 'DynamoDB', 'AWS'],
      },
      {
        name: 'Policy/Rules Engine',
        summary: [
          [
            'Designed and implemented a rules engine that applied policies based on client ' +
              'configuration, allowing clients to differentiate authentication methods across ' +
              'user groups.',
          ],
        ],
        skills: ['NodeJS', 'MySQL'],
      },
      {
        name: 'GDPR',
        summary: [
          [
            'Allow European Union users to request that their data be removed from the system ' +
              'and provide support functionality to perform those actions.',
          ],
        ],
        skills: ['NodeJS', 'MySQL', 'DynamoDB'],
      },
      {
        name: 'Refresh Tokens',
        summary: [
          [
            'Implemented the ability for long running processes to request refresh tokens that ' +
              'would allow a session refresh if the process ran longer than session expiration.',
          ],
        ],
        skills: ['NodeJS', 'MySQL', 'DynamoDB'],
      },
      {
        name: 'Search Framework with Pagination',
        summary: [
          [
            'Developed a search framework that could be configured by database model to paginate ' +
              'records based on specific fields and ordering.',
          ],
        ],
        skills: ['NodeJS', 'MySQL'],
      },
      {
        name: 'Obligations Framework',
        summary: [
          [
            'Designed and implemented functionality to lock users out of the system until ' +
              'specific conditions were met. Only pages and APIs required to meet the obligation ' +
              'were available to the user.',
          ],
        ],
        skills: ['NodeJS', 'MySQL', 'DynamoDB'],
      },
      {
        name: 'Feature Toggles',
        summary: [
          [
            'Designed and implemented a feature toggle system and an admin console to manage ' +
              'configuration, which enabled incremental rollouts and was adopted by multiple ' +
              'teams across the organization, allowing immediate rollbacks of problematic ' +
              'features.',
          ],
        ],
        skills: ['NodeJS', 'DynamoDB'],
      },
      {
        name: 'SAML as a Service Provider',
        summary: [
          [
            'Developed a Java service, using Spring Boot, to handle SAML responses, allowing our ' +
              'platform to integrate with legacy and external systems and enabling the sales ' +
              'team to target additional clients.',
          ],
        ],
        skills: ['Java', 'Spring Boot', 'NodeJS', 'MySQL', 'DynamoDB'],
      },
      {
        name: 'SAML as an Identity Provider',
        summary: [
          [
            'Expanded on the SAML Java service to handle SAML requests, allowing our platform to ' +
              'become an identity provider for other applications across the company and ' +
              'external clients.',
          ],
        ],
        skills: ['Java', 'Spring Boot', 'NodeJS', 'MySQL', 'DynamoDB'],
      },
    ],
  },
  {
    name: 'Credit Suisse',
    logo: `${logos}/credit_suisse_logo.png`,
    roles: [
      { title: 'Software Engineer III', start: '2015-01', end: '2017-10' },
      { title: 'Software Engineer II', start: '2013-05', end: '2015-01' },
    ],
    summary: [
      [
        'Developed and maintained Java web services and C# desktop applications for persisting ' +
          'OTC derivative trades to multiple data stores, and conditionally triggering ' +
          'downstream events.',
      ],
    ],
    projects: [
      {
        name: 'Regression Testing Tools for Legacy Systems',
        summary: [
          [
            'Led team in the creation of automated regression and integration testing tools that ' +
              'significantly reduced the need for QA testing on multiple legacy applications. ' +
              'This saved days of testing time each release.',
          ],
        ],
        skills: ['Java', 'Teamcity'],
      },
      {
        name: 'Derivatives Persistence Service Decoupling',
        summary: [
          [
            'Our persistence service was heavily coupled to external services, which made ' +
              'automated testing difficult. Refactoring to introduce dependency injection ' +
              'allowed testing of code changes on the local workstation, saving hours per ' +
              'change. This also enabled greater unit test coverage by enabling the mocking of ' +
              'external services.',
          ],
        ],
        skills: ['Java'],
      },
      {
        name: 'Commodities Migration',
        summary: [
          [
            'Project to add support for commodities trades into an existing trade store, with ' +
              'the goal of decommissioning third party product Endur. This saved the firm over ' +
              '$2 million a year by enabling the continued trading of profitable products while ' +
              'retiring the others. My work included new database schema, surveillance reports, ' +
              'regulatory reporting flows, and persistence service enhancements.',
          ],
        ],
        skills: ['Oracle DB', 'Sybase', 'Java', 'Drools'],
      },
      {
        name: 'Equities Continuous Improvement',
        summary: [
          [
            'I worked directly with Equities traders and middle office to determine pain points ' +
              'and develop corresponding solutions. Examples include extending existing APIs ' +
              'with new functionality, developing automated processes to reduce manual ' +
              'intervention, and simplifying flows to allow retirement of legacy services and ' +
              'processes. This was my day-to-day work alongside the larger projects.',
          ],
        ],
        skills: ['Java', 'Drools', 'Oracle DB', 'Sybase'],
      },
      {
        name: 'Implementation of Switch Ticketing Flow for Listed Trades',
        summary: [
          [
            'I added a new API to allow listed trades to be switch ticketed automatically, which ' +
              'reduced manual intervention of these trades by seventy-five percent. I introduced ' +
              'Spring into the persistence service layer for this project as the first step in ' +
              'a larger initiative to convert the entire service from EJB.',
          ],
        ],
        skills: ['Java', 'Spring Framework'],
      },
      {
        name: 'Exception Management for Asynchronous Enrichment Service',
        summary: [
          [
            'The existing exception flow was hard coded for the requirements of the Credit desk. ' +
              'I refactored the main flow to make use of the adaptor pattern, which allowed me to ' +
              'easily incorporate the conflicting requirements from the Equities desk. I also ' +
              'applied the dependency injection pattern which enabled mocking of external ' +
              'services and more complete unit and flow test coverage of the application.',
          ],
        ],
        skills: ['Java'],
      },
    ],
  },
  {
    name: 'The College of New Jersey',
    logo: `${logos}/tcnj_logo.jpg`,
    roles: [
      { title: 'Adjunct Professor of Mechanical Engineering', start: '2011-08', end: '2012-12' },
    ],
    summary: [
      [
        'Writing lesson plans, preparing presentations, designing examinations and projects, ' +
          'lecturing, and evaluating student work. Taught freshman level design lab (ENG-142) ' +
          'and sophomore level statics (ENG-222).',
      ],
    ],
    projects: [
      {
        name: 'Freshman Intro Lab - Pulse Detector Circuit',
        summary: [
          [
            'Designed a biomedical/electrical engineering lab project for freshmen students. The ' +
              'students were provided a circuit diagram with missing values and the equations ' +
              'needed to solve for those values. In groups, the students would need to apply ' +
              'those equations to figure out resistances required in their amplifier circuit. ' +
              'They would then need to fabricate it and test it using a signal generator. The ' +
              'goal was to have an LED blink along with the signal peaks.',
          ],
        ],
        skills: ['Circuits', 'Medical Devices'],
      },
      {
        name: 'Statics Coding Projects',
        summary: [
          [
            'Put together two coding projects as part of the ENG-222: Statics course work. ' +
              'Students were allowed to use MATLAB or C++ to accomplish these. The first project ' +
              'was to write a program that could find the resultant of three (or more) forces. ' +
              'The second was to write a program that could find the equivalent force-couple ' +
              'system at any point for a given system of forces and/or moments applied to a ' +
              'structure or machine part.',
          ],
        ],
        skills: ['MATLAB', 'C++', 'Statics'],
      },
    ],
  },
  {
    name: 'The College of New Jersey',
    logo: `${logos}/tcnj_logo.jpg`,
    roles: [
      { title: 'Biomedical Engineering Research Assistant', start: '2007-06', end: '2009-05' },
    ],
    summary: [
      [
        'Worked under Dr. Brett BuSha performing research into heart rate and breathing rate ' +
          'patterns in human test subjects. Required writing proposals to regulatory bodies, ' +
          'collecting data from fellow student volunteers, analyzing recorded data, and ' +
          'reporting on the results.',
      ],
    ],
    projects: [
      {
        name: 'Institutional Review Board Proposal',
        summary: [
          [
            'Submitted and got approval for recording data from test subjects for heart and ' +
              'breathing rate research.',
          ],
        ],
        skills: ['Medical Devices'],
      },
      {
        name: 'Data Collection',
        summary: [
          [
            'Record heart and breathing signals from test subjects under differing conditions. ' +
              'Data was recorded while at rest, performing exercise, and breathing through ' +
              'either the mouth or the nose exclusively.',
          ],
        ],
        skills: ['Electronics', 'Medical Devices'],
      },
      {
        name: 'Data Analysis and Publication',
        summary: [
          [
            'Analyze the collected data using detrended fluctuation analysis to remove any ' +
              'non-stationary underlying statistics (mean, variance, etc.). Lab group published ' +
              'two papers, the first compared variability in human breathing between gender and ' +
              'breathing route, while the second compared it between gender and level of ' +
              'physical activity.',
          ],
        ],
        skills: ['MATLAB', 'Electronics', 'Medical Devices'],
      },
    ],
  },
  {
    name: "Friendly's",
    logo: `${logos}/friendlys_logo.png`,
    roles: [{ title: 'Line Cook', start: '2004-10', end: '2005-05' }],
    summary: [
      [
        'Prepared and cooked a variety of dishes, ensuring the highest level of quality and ' +
          'consistency. Gained a thorough understanding of kitchen operations, including food ' +
          'handling, portion control, and inventory management. Required the ability to work ' +
          'under pressure in a fast-paced environment, while maintaining a positive and ' +
          'cooperative attitude with team members.',
      ],
    ],
    projects: [],
  },
  {
    name: 'Berkeley Sweet Shops',
    logo: `${logos}/berkeley_logo.png`,
    roles: [
      { title: 'Manager', start: '2006-05', end: '2013-09' },
      { title: 'Kitchen Supervisor', start: '2002-05', end: '2006-05' },
      { title: 'Kitchen Staff', start: '1997-06', end: '2002-05' },
    ],
    summary: [
      [
        'Started as staff in the kitchen, assisting with prepping, cleaning, and assisting ' +
          'making candy. Promoted (2002) to kitchen supervisor and duties grew to include ' +
          'ingredient and product inventory tracking, supervising kitchen staff, and making ' +
          'candy. Promoted to manager (2006) of over 20 customer service associates. Handled ' +
          'scheduling, registers, bookkeeping, managed customer complaints, and resolved ' +
          'disputes. Ran the entire business while the owner was indisposed on multiple ' +
          'occasions.',
      ],
    ],
    projects: [],
  },
];
