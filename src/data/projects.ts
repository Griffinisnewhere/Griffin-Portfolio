export interface ProjectStep {
	title: string;
	description: string;
}

export interface ProjectScreenshot {
	label: string;
	src?: string;
	alt?: string;
}

export interface Project {
	slug: string;
	title: string;
	platform: string;
	category: string;
	type?: string;
	thumbnail?: string;
	summary: string;
	introduction: string;
	problem: string;
	solution: string;
	steps: ProjectStep[];
	tools: string[];
	screenshots: ProjectScreenshot[];
	demonstrates: string[];
	verification: string[];
	takeaways: string[];
	limitations: string[];
}

export const projects: Project[] = [
	{
		slug: 'brightsmile-dental-clinic',
		title: 'BrightSmile Dental Clinic',
		platform: 'GoHighLevel',
		category: 'Clinic Operations',
		thumbnail: '/images/projects/brightsmile/thumb.webp',
		summary:
			'A GoHighLevel CRM demonstration for a dental practice, covering enquiry capture, pipeline stages and follow-up tasks.',
		introduction:
			'A demonstration build exploring how a dental clinic could organise patient enquiries in one CRM instead of across phone notes, email and spreadsheets.',
		problem:
			'A busy clinic receives enquiries through phone calls, emails and web forms. When those arrive in different places, staff have to copy details into a CRM by hand and rely on memory for follow-ups. That work is slow, repetitive and easy to drop.',
		solution:
			'A GoHighLevel pipeline that gives every enquiry one contact record, one stage in the patient journey and one clear next action. The build focuses on structure and consistency rather than live automation.',
		steps: [
			{
				title: 'Capture',
				description:
					'An enquiry is recorded as a contact, with the enquiry type stored in a custom field.',
			},
			{
				title: 'Organise',
				description:
					'The contact is tagged and moved into the matching pipeline stage so the practice can see where each enquiry stands.',
			},
			{
				title: 'Assign',
				description:
					'An owner is recorded on the contact, making responsibility for the next step explicit.',
			},
			{
				title: 'Follow up',
				description:
					'A follow-up task is created against the contact so no enquiry is left without a next action.',
			},
		],
		tools: ['GoHighLevel', 'Pipelines', 'Custom Fields', 'Tasks & Follow-ups'],
		screenshots: [
			{
				label: 'Automation workflow canvas',
				src: '/images/projects/brightsmile/Workflow.PNG',
				alt: 'Automation workflow canvas for the BrightSmile demonstration build',
			},
			{
				label: 'CRM set-up',
				src: '/images/projects/brightsmile/set-up.PNG',
				alt: 'CRM set-up screen for the BrightSmile demonstration build',
			},
			{
				label: 'Booked appointment calendar',
				src: '/images/projects/brightsmile/booked%20calendar.PNG',
				alt: 'Calendar showing booked appointments in the BrightSmile build',
			},
			{
				label: 'Test conversation',
				src: '/images/projects/brightsmile/test%20conversation.PNG',
				alt: 'Test conversation with the assistant in the BrightSmile build',
			},
		],
		demonstrates: [
			'Contacts are created with consistent fields instead of free-form notes.',
			'Every enquiry has a visible pipeline stage and a named owner.',
			'Follow-up tasks give each enquiry a defined next step.',
		],
		verification: [
			'Manual contact creation — to be documented with screenshots.',
			'Pipeline stage transitions — to be documented with screenshots.',
			'Follow-up task creation — to be documented with screenshots.',
		],
		takeaways: [
			'Mapping the enquiry lifecycle first made the pipeline stages obvious.',
			'Consistent custom fields matter more than a long feature list.',
			'A CRM build is only useful if the next action is visible at a glance.',
		],
		limitations: [
			'This is a demonstration build, not a live clinic deployment.',
			'No patient data is used anywhere in the build.',
			'Appointment reminders, forms and email templates are not included.',
		],
	},
	{
		slug: 'northstar-realty',
		title: 'Northstar Realty',
		platform: 'GoHighLevel',
		category: 'Real Estate',
		thumbnail: '/images/projects/northstar-realty/thumb.webp',
		summary:
			'A GoHighLevel CRM demonstration for a real estate team, focused on enquiry capture, contact organisation and follow-up structure.',
		introduction:
			'A demonstration build exploring how a real estate team could keep buyer and seller enquiries organised in a single CRM.',
		problem:
			'Real estate enquiries arrive from listings, referrals and direct messages. Without one place to record them, agents lose track of who is waiting, which stage they are at, and who should follow up next.',
		solution:
			'A GoHighLevel pipeline with separate handling for buyer and seller enquiries, contact records that capture intent, and follow-up tasks attached to each contact.',
		steps: [
			{
				title: 'Capture',
				description:
					'Enquiries are recorded as contacts, with a source field noting where each one came from.',
			},
			{
				title: 'Qualify',
				description:
					'Buyer and seller enquiries are separated so each one follows the appropriate path.',
			},
			{
				title: 'Organise',
				description:
					'Contacts move through pipeline stages that reflect where they are in the conversation.',
			},
			{
				title: 'Follow up',
				description:
					'A task is created for the next contact attempt so nothing is left waiting.',
			},
		],
		tools: ['GoHighLevel', 'Pipelines', 'Custom Fields', 'Tasks & Follow-ups'],
		screenshots: [
			{
				label: 'Funnel landing page',
				src: '/images/projects/northstar-realty/Funnel%20landing%20page.PNG',
				alt: 'Funnel landing page for the Northstar Realty demonstration build',
			},
			{
				label: 'Enquiry capture form',
				src: '/images/projects/northstar-realty/Inquiry%20form.PNG',
				alt: 'Enquiry capture form in the Northstar Realty build',
			},
			{
				label: 'Property showcase page',
				src: '/images/projects/northstar-realty/houses%20showcase.PNG',
				alt: 'Property showcase page in the Northstar Realty build',
			},
			{
				label: 'Lead qualification',
				src: '/images/projects/northstar-realty/lead-qualification.PNG',
				alt: 'Lead qualification view in the Northstar Realty build',
			},
			{
				label: 'Lead qualification detail',
				src: '/images/projects/northstar-realty/lead-qualification2.PNG',
				alt: 'Detailed lead qualification record in the Northstar Realty build',
			},
			{
				label: 'Workflow execution log',
				src: '/images/projects/northstar-realty/execution-log.PNG',
				alt: 'Workflow execution log for the Northstar Realty build',
			},
		],
		demonstrates: [
			'Buyer and seller enquiries are tracked separately.',
			'Each contact carries a source and an owner.',
			'Follow-up tasks keep the next action visible.',
		],
		verification: [
			'Manual enquiry entry — to be documented with screenshots.',
			'Buyer / seller separation — to be documented with screenshots.',
			'Follow-up task creation — to be documented with screenshots.',
		],
		takeaways: [
			'Separating enquiry types early prevents a single tangled pipeline.',
			'A source field makes it clear which channels actually produce enquiries.',
			'Ownership has to be explicit or contacts stall.',
		],
		limitations: [
			'This is a demonstration build, not a live brokerage deployment.',
			'No MLS or listings feed is connected.',
			'No live client data is used.',
		],
	},
	{
		slug: 'jobmatch-automation',
		title: 'JobMatch AI Automation',
		platform: 'n8n',
		category: 'Workflow Automation',
		thumbnail: '/images/projects/jobmatch-automation/thumb.webp',
		summary:
			'An n8n workflow that matches job seeker profiles against a list of openings and returns the shortlist automatically.',
		introduction:
			'A demonstration n8n workflow that takes a job seeker profile, compares it against a set of listings and produces a shortlist.',
		problem:
			'Searching for relevant roles manually means reading through the same listings repeatedly. The matching rules live in someone\u2019s head, so the same effort is repeated for every search.',
		solution:
			'An n8n workflow that accepts a profile, reads a listings source, normalises both, and filters the listings down to those that match. The shortlist is then returned as the workflow output.',
		steps: [
			{
				title: 'Input',
				description: 'A job seeker profile is supplied to the workflow.',
			},
			{
				title: 'Fetch',
				description: 'The listings source is read into the workflow.',
			},
			{
				title: 'Normalise',
				description:
					'Profile and listing fields are mapped to a shared structure.',
			},
			{
				title: 'Match',
				description: 'Filtering logic compares the profile against each listing.',
			},
			{
				title: 'Deliver',
				description: 'The shortlist is returned as the workflow output.',
			},
		],
		tools: ['n8n', 'Webhook node', 'Set / Code nodes', 'Filter / IF nodes'],
		screenshots: [
			{
				label: 'Workflow overview',
				src: '/images/projects/jobmatch-automation/Workflow.PNG',
				alt: 'n8n workflow overview for the JobMatch AI automation',
			},
			{
				label: 'Execution log',
				src: '/images/projects/jobmatch-automation/Job%20Match%20AI%20logs.PNG',
				alt: 'Execution log from the JobMatch AI workflow',
			},
		],
		demonstrates: [
			'Profile and listing data are normalised into one structure.',
			'Match logic is separated from data fetching.',
			'The workflow returns a shortlist rather than a raw dump.',
		],
		verification: [
			'Profile input — to be documented with screenshots.',
			'Match filtering — to be documented with screenshots.',
			'Output shortlist — to be documented with screenshots.',
		],
		takeaways: [
			'Separating fetch from match keeps the workflow readable.',
			'Normalisation is what makes comparison possible at all.',
			'Simple, explainable rules beat opaque matching for a demo.',
		],
		limitations: [
			'Matching logic is defined inside the workflow and can be inspected directly.',
			'No live job board is connected.',
			'Results depend entirely on the quality of the input data.',
		],
	},
	{
		slug: 'ai-lead-generation-qualification',
		title: 'AI Lead Generation & Qualification Automation',
		platform: 'Make.com',
		category: 'Lead Generation',
		thumbnail: '/images/projects/make-lead-generation/thumb.webp',
		summary:
			'A Make.com automation for lead generation and qualification, with AI used inside a single connected scenario.',
		introduction:
			'A completed Make.com project that automates the lead generation and qualification flow, turning incoming leads into structured records without manual re-entry.',
		problem:
			'Lead generation and qualification usually involve the same repeated steps: collecting enquiries, checking whether they are worth pursuing, and passing the useful ones on. Doing that by hand for every lead is slow and inconsistent.',
		solution:
			'A Make.com scenario that connects lead capture and qualification into one automated flow, with AI used within the scenario to help process the incoming lead information.',
		steps: [
			{
				title: 'Capture',
				description: 'A new lead enters the scenario from its source.',
			},
			{
				title: 'Process',
				description:
					'The scenario processes the lead information, with AI used inside the workflow.',
			},
			{
				title: 'Qualify',
				description:
					'The lead is assessed against the qualification logic defined in the scenario.',
			},
			{
				title: 'Record',
				description:
					'The result is stored so qualified leads can be picked up from there.',
			},
		],
		tools: ['Make.com', 'AI-assisted processing'],
		screenshots: [
			{
				label: 'Make.com scenario overview',
				src: '/images/projects/make-lead-generation/scenario.png',
				alt: 'Make.com scenario for the AI lead generation and qualification automation',
			},
		],
		demonstrates: [
			'The lead flow runs inside a single Make.com scenario.',
			'AI is applied within the automation instead of as a separate manual step.',
			'Qualified leads are recorded by the scenario rather than copied by hand.',
		],
		verification: [
			'Scenario execution — to be documented with screenshots.',
			'Qualification output — to be documented with screenshots.',
		],
		takeaways: [
			'Keeping the flow in one scenario makes the process easier to follow.',
			'AI is most useful when it sits inside the workflow rather than beside it.',
			'Qualification logic should be explicit enough to explain.',
		],
		limitations: [
			'Module-level detail is documented in the scenario itself.',
			'No live client data is used.',
			'No lead volume, conversion or revenue results are claimed.',
		],
	},
	{
		slug: 'ai-invoice-processing',
		title: 'AI Invoice & Receipt Processing Automation',
		platform: 'Make.com',
		category: 'Finance Operations',
		thumbnail: '/images/projects/make-invoice-processing/thumb.webp',
		summary:
			'A Make.com automation that processes invoices and receipts, using AI to read the documents and structure the extracted data.',
		introduction:
			'A completed Make.com project that automates invoice and receipt processing, turning incoming documents into structured data.',
		problem:
			'Invoices and receipts arrive in different layouts, and copying the details out of each one by hand is repetitive and easy to get wrong. The same fields have to be entered again for every document.',
		solution:
			'A Make.com scenario that takes an incoming invoice or receipt, uses AI to read the document, and passes the extracted fields on in a structured form.',
		steps: [
			{
				title: 'Receive',
				description: 'An invoice or receipt enters the scenario.',
			},
			{
				title: 'Extract',
				description:
					'AI is used to read the document and pull out the relevant fields.',
			},
			{
				title: 'Structure',
				description:
					'The extracted fields are mapped into a consistent format.',
			},
			{
				title: 'Record',
				description: 'The structured result is stored for review or export.',
			},
		],
		tools: ['Make.com', 'AI-assisted document processing'],
		screenshots: [
			{
				label: 'Make.com scenario overview',
				src: '/images/projects/make-invoice-processing/scenario.png',
				alt: 'Make.com scenario for the AI invoice and receipt processing automation',
			},
		],
		demonstrates: [
			'The document flow runs inside a single Make.com scenario.',
			'AI handles the document reading step instead of manual data entry.',
			'Output is produced in a structured, consistent format.',
		],
		verification: [
			'Scenario execution — to be documented with screenshots.',
			'Extracted field output — to be documented with screenshots.',
		],
		takeaways: [
			'Document processing is a good fit for automation because the steps repeat.',
			'Structuring the output matters as much as extracting it.',
			'AI works best here as one step inside a predictable flow.',
		],
		limitations: [
			'Module-level detail is documented in the scenario itself.',
			'No live client documents are used.',
			'No accuracy, time-saving or cost results are claimed.',
		],
	},
	{
		slug: 'autocad-kiosk',
		title: 'AutoCAD Kiosk Design',
		platform: 'AutoCAD',
		category: 'Technical Drafting',
		type: 'Academic Project',
		thumbnail: '/images/projects/autocad-kiosk/thumb.webp',
		summary:
			'A kiosk model built in AutoCAD as an academic project, covering 2D layout, 3D views and technical drafting.',
		introduction:
			'A demonstration of technical drafting in AutoCAD: a kiosk modelled with a measured layout, organised layers and both 2D and 3D views, produced for an academic brief.',
		problem:
			'A kiosk has to fit a defined footprint and be documented clearly enough for someone else to understand. Without a measured drawing, proportions, clearances and panel placement are easy to misjudge.',
		solution:
			'A kiosk model built in AutoCAD, starting from a 2D layout and extended into 3D and isometric views so the same design can be checked from more than one angle before it is presented.',
		steps: [
			{
				title: 'Set-up',
				description:
					'Drawing units, layers and scale are established before modelling begins.',
			},
			{
				title: '2D layout',
				description:
					'The kiosk footprint and internal layout are drawn in 2D with dimensions.',
			},
			{
				title: '3D model',
				description:
					'The 2D layout is extended into a 3D model to check proportions and depth.',
			},
			{
				title: 'Presentation',
				description:
					'Rendered and isometric views are produced for presentation and review.',
			},
		],
		tools: ['AutoCAD'],
		screenshots: [
			{
				label: '3D view',
				src: '/images/projects/autocad-kiosk/3D%20view.PNG',
				alt: '3D view of the AutoCAD kiosk model',
			},
			{
				label: 'Isometric views',
				src: '/images/projects/autocad-kiosk/Isometric%20views.PNG',
				alt: 'Isometric views of the AutoCAD kiosk model',
			},
			{
				label: 'Rendered kiosk',
				src: '/images/projects/autocad-kiosk/rendered%20kiosk.png',
				alt: 'Rendered presentation view of the AutoCAD kiosk',
			},
		],
		demonstrates: [
			'A kiosk layout modelled in AutoCAD with consistent dimensions.',
			'The same design presented as 2D, 3D and isometric views.',
			'Technical drafting principles applied to an academic brief.',
		],
		verification: [
			'Model and view screenshots — included in the gallery.',
			'Dimension accuracy — to be documented alongside the drawings.',
		],
		takeaways: [
			'Modelling in 3D after a 2D layout makes proportion problems easier to spot.',
			'Consistent layers keep technical drawings readable.',
			'Starting from a measured plan avoids guesswork later in the model.',
		],
		limitations: [
			'Academic project, not a client commission.',
			'No fabrication, client review or real-world installation.',
			'No measurements, cost or performance results are claimed.',
		],
	},
	{
		slug: 'brochure-flyer-design',
		title: 'Brochure & Flyer Design',
		platform: 'CorelDRAW',
		category: 'Graphic Design',
		type: 'Academic Project',
		thumbnail: '/images/projects/brochure-flyer-design/thumb.webp',
		summary:
			'A brochure and flyer series designed in CorelDRAW as an academic project, covering print-ready layouts and visual hierarchy.',
		introduction:
			'A demonstration of print design in CorelDRAW: a brochure and a two-sided flyer laid out for clarity, consistency and presentation.',
		problem:
			'Marketing materials have to communicate information quickly and still look consistent in print. Without a clear grid and hierarchy, text and imagery compete for attention and the message gets lost.',
		solution:
			'A set of print-oriented layouts built in CorelDRAW, using a consistent grid, a clear type hierarchy and controlled image placement across both the brochure and the flyer.',
		steps: [
			{
				title: 'Set-up',
				description:
					'Document size, orientation and print settings are established before layout begins.',
			},
			{
				title: 'Layout',
				description:
					'Content is arranged on a grid with a deliberate reading order.',
			},
			{
				title: 'Design',
				description:
					'Typography, imagery and colour are applied consistently across the pieces.',
			},
			{
				title: 'Export',
				description:
					'Print-ready files are exported for review and presentation.',
			},
		],
		tools: ['CorelDRAW'],
		screenshots: [
			{
				label: 'Brochure layout',
				src: '/images/projects/brochure-flyer-design/brochure.PNG',
				alt: 'Brochure layout designed in CorelDRAW',
			},
			{
				label: 'Flyer front',
				src: '/images/projects/brochure-flyer-design/FLYER%20front.PNG',
				alt: 'Front side of the flyer design',
			},
			{
				label: 'Flyer back',
				src: '/images/projects/brochure-flyer-design/flyer%20back.jpg',
				alt: 'Back side of the flyer design',
			},
		],
		demonstrates: [
			'Print-oriented layouts built in CorelDRAW.',
			'Consistent typography and visual hierarchy across two formats.',
			'A brochure and a two-sided flyer produced for an academic brief.',
		],
		verification: [
			'Layout screenshots — included in the gallery.',
			'Print-readiness (bleed, resolution) — to be documented.',
		],
		takeaways: [
			'Setting up the document grid first makes layout decisions faster.',
			'A clear hierarchy matters more than decoration.',
			'Designing two formats together keeps the visual language consistent.',
		],
		limitations: [
			'Academic project, not a client commission.',
			'No commercial print run or client review.',
			'No performance or business results are claimed.',
		],
	},
	{
		slug: 'social-media-post-samples',
		title: 'Social Media Post Samples',
		platform: 'Canva',
		category: 'Social Media Design',
		type: 'Design Samples',
		thumbnail: '/images/projects/social-media-post-samples/thumb.webp',
		summary:
			'A set of social media post designs created in Canva, exploring informative, motivational and promotional layouts.',
		introduction:
			'A collection of social media post samples designed in Canva, focused on clean layouts, readable typography and clear messaging for feeds.',
		problem:
			'Social posts have to communicate quickly in a crowded feed. Without a clear hierarchy, the message and the visual compete and the post gets scrolled past.',
		solution:
			'A series of post designs built in Canva, each using a consistent layout approach with a defined focal point, readable type and a clear message.',
		steps: [
			{
				title: 'Message',
				description: 'Define the point of the post and who it is for.',
			},
			{
				title: 'Layout',
				description: 'Choose a format and arrange the visual hierarchy.',
			},
			{
				title: 'Design',
				description: 'Apply typography, colour and imagery consistently.',
			},
			{
				title: 'Review',
				description: 'Check readability at feed size before exporting.',
			},
		],
		tools: ['Canva'],
		screenshots: [
			{
				label: 'Informative post',
				src: '/images/projects/social-media-post-samples/Informative%20Post.png',
				alt: 'Informative social media post design',
			},
			{
				label: 'Motivational post with product placement',
				src: '/images/projects/social-media-post-samples/Motivational%20Post%20with%20Product%20Placement.png',
				alt: 'Motivational social media post with product placement',
			},
			{
				label: 'Promotional advertisement post',
				src: '/images/projects/social-media-post-samples/PromotionalAdvertisement%20Post.png',
				alt: 'Promotional social media advertisement post',
			},
		],
		demonstrates: [
			'Three social post layouts produced in Canva.',
			'Consistent typography and hierarchy across different message types.',
			'Designs sized and composed for social feeds.',
		],
		verification: [
			'Design samples — included in the gallery.',
			'Live campaign performance — not measured.',
		],
		takeaways: [
			'A clear focal point makes a post readable at feed size.',
			'Reusing a layout system keeps a series visually consistent.',
			'Less text per post usually communicates better.',
		],
		limitations: [
			'Independent design samples, not client work.',
			'No campaign, engagement or performance data.',
			'No client approval or commercial use.',
		],
	},
];

export function getProject(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}