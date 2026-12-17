export type ServiceKey = 'strategy' | 'creative' | 'growth' | 'automation';
export type StudioServiceKey = ServiceKey | 'software' | 'agents' | 'business';
export const services: { key: StudioServiceKey; id: string; title: string; statement: string; description: string; items: string[]; deliverable: string }[] = [
  {key:'strategy',id:'brand-strategy',title:'Brand & strategy',statement:'Define what buyers should know about you.',description:'We work out who your business serves, what makes it a better choice for those buyers, and how to express that through messaging and visual identity.',items:['Audience research','Brand positioning','Visual identity','Messaging','Campaign strategy','Content and channel planning'],deliverable:'Positioning, key messages and visual identity guidelines.'},
  {key:'creative',id:'creative-content',title:'Creative & content',statement:'Campaigns and content built for your channels.',description:'We develop concepts, write copy and design the assets you need for a launch or an ongoing content plan. We adapt each idea for the format and audience.',items:['Creative direction','Social content','Video concepts and edits','Campaign design','Copywriting','Website design and content','Brand templates'],deliverable:'Social campaigns, video creative, copy and website content.'},
  {key:'growth',id:'performance-growth',title:'Performance & growth',statement:'Paid media, SEO and conversion working together.',description:'We run paid campaigns, improve search visibility and design landing pages around a specific action. We track what turns into enquiries so you can decide where to invest next.',items:['Meta Ads','Google Ads','LinkedIn Ads','Search engine optimisation','Lead generation','Conversion optimisation','Analytics and reporting'],deliverable:'Campaign setup, landing pages and reporting.'},
  {
    key: 'software', id: 'custom-software-development', title: 'Custom software development',
    statement: 'Build a portal, dashboard or app around the way you work.',
    description: 'We design and develop web applications for customers and internal teams. We map the work with the people who do it, prototype the main screens, then build, test and connect the application to your existing systems.',
    items: ['Customer and partner portals', 'Internal tools and dashboards', 'Booking and inventory systems', 'API and database integrations', 'Testing, deployment and maintenance'],
    deliverable: 'A working application with documentation and a handover for your team.',
  },
  {
    key: 'automation', id: 'ai-automation', title: 'AI automation',
    statement: 'Turn emails and documents into structured records.',
    description: 'We build workflows that read incoming emails, extract details from documents and draft responses. We test them against real examples and flag missing or uncertain information for your team to check.',
    items: ['Inbox classification and routing', 'Data extraction from PDFs and invoices', 'Meeting summaries and action items', 'Draft replies for approval', 'Accuracy checks and exception handling'],
    deliverable: 'An automated workflow with review steps and test cases.',
  },
  {
    key: 'agents', id: 'ai-agents', title: 'AI agents',
    statement: 'Help customers get answers and complete routine requests.',
    description: 'We build AI agents that answer questions using your approved sources and take specific actions in your software. You decide which records an agent can read, what it can change and when it must ask a person for approval.',
    items: ['Customer support and booking assistants', 'Internal knowledge search', 'CRM and calendar actions', 'Permission controls and human handover', 'Conversation testing and monitoring'],
    deliverable: 'A tested agent connected to your tools with clear limits on its actions.',
  },
  {
    key: 'business', id: 'business-automation', title: 'Business automation',
    statement: 'Connect your tools so routine work moves between teams.',
    description: 'We connect the tools your team already uses. A new order, approved quote or completed form can update records, assign work and trigger reminders. We set up alerts and retries so your team can resolve failed steps.',
    items: ['CRM and sales follow-up', 'Customer and employee onboarding', 'Invoice and approval workflows', 'Scheduled reports and notifications', 'Error alerts and recovery'],
    deliverable: 'Connected business systems with documented rules and a recovery plan.',
  },
];
// The original four service diagrams are still used by the interactive studio components.
export const coreServices = services.filter(
  (service): service is (typeof services)[number] & { key: ServiceKey } =>
    ['strategy', 'creative', 'growth', 'automation'].includes(service.key),
);

export const process = [
  {title:'Find the signal',text:'Understand the business, the audience and the opportunity.'},
  {title:'Build the idea',text:'Turn insight into a clear strategic and creative direction.'},
  {title:'Make it move',text:'Launch the campaigns, content, websites and systems.'},
  {title:'Measure the impact',text:'Track what matters. Learn from the result. Keep improving.'}
];
export type CaseStudy = { slug:string; title:string; client:string; kind:'client'|'studio'; published:boolean; challenge:string; insight:string; idea:string; built:string[]; execution:string; results:string; impact:string; metrics:{label:string;value:string;source:string;verifiedAt:string}[] };
export const caseStudies:CaseStudy[]=[{slug:'inde-in-motion',title:'One mark. A world in motion.',client:'INDE DIGITAL',kind:'studio',published:true,challenge:'Connect a distinctive handwritten mark to a clear, consistent digital identity.',insight:'The supplied mark already carries the right qualities: human character, connection and forward movement.',idea:'FLOW: an idea moving through strategy, creative, distribution and automation towards impact.',built:['A vector logo family','A colour and typography system','A responsive website preview','A reusable brand asset library'],execution:'Preserve the recognisable silhouette, make the mark scalable, and translate its movement into restrained interactions and editorial layouts.',results:'Identity and website concept developed for review. This is a studio project in progress.',impact:'Commercial impact has not yet been measured. No client performance claims are made.',metrics:[]}];
export type Insight = {slug:string;category:string;title:string;summary:string;body:{heading:string;copy:string}[]};
export const insights:Insight[]=[
  {slug:'attention-is-a-start',category:'Campaign planning',title:'Plan what happens after the click',summary:'Use the same offer in the ad, on the landing page and in the follow-up.',body:[{heading:'Choose one next action',copy:'Write down what you want someone to do after seeing the campaign. If the goal is quote requests for fleet servicing, the page needs enough detail for a fleet manager to decide whether to ask for a quote.'},{heading:'Carry the offer onto the page',copy:'Use the same service name and offer in the ad and on the landing page. Explain which fleets you serve and ask for the details that help you respond, such as company email and fleet size.'},{heading:'Measure enquiries you can use',copy:'Track completed requests and record which ones meet your criteria. Review those alongside ad spend to see which campaigns bring in the kinds of enquiries your team can act on.'}]},
  {slug:'automate-friction',category:'Workflow design',title:'How to choose your first automation',summary:'Start with a repeated handover, name its owner and test the exceptions.',body:[{heading:'Map one handover',copy:'Take a process your team repeats, such as copying website enquiries into a CRM. Write down what starts it, which fields need to move, and who picks up the record.'},{heading:'Keep a person on exceptions',copy:'Decide what should happen when the form is incomplete, the account already exists or the request doesn’t match a service. Send those cases to an owner who can check the details.'},{heading:'Test it before relying on it',copy:'Use sample enquiries that cover new accounts, duplicates and missing information. Check whether each arrives at the right person, and give the team a way to handle a lead manually if the workflow fails.'}]},
  {slug:'identity-that-moves',category:'Visual identity',title:'Make a logo work across formats',summary:'Test your identity where people will actually see it, from an avatar to a proposal.',body:[{heading:'Identify what people recognise',copy:'For INDE, the tilted dot, connected loops and upward finish make the mark recognisable. Those details stayed when we prepared the vector versions and built the logo family around them.'},{heading:'Test the smallest use first',copy:'Check the mark as a small avatar and in the header of a mobile site. Use the standalone symbol where the lettering would be too small and the full lockup when there’s room.'},{heading:'Give the team working files',copy:'Supply assets for light and dark backgrounds, specify type and colour, and include templates for common jobs. Test the rules on a real proposal, social post and web page before handing them over.'}]}
];
