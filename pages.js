/* ====== EDIT THESE ====== */
var CONFIG={
  email:"novelle.creative.studio0@gmail.com",
  form:"https://docs.google.com/forms/d/e/1FAIpQLSd5dJ4VAEVLbOQPkJxRB5feMEJ_7dPxVCzGKsSSDYfXdphvTg/viewform",
  sundayPost:"1000019814.png",     // Sunday Table Instagram post image
  sundayMenu:"1000019857.png",     // Sunday Table menu image
  maisonCover:"maison-cover.png",  // screenshot of the Maison Botanique home page
  maisonShots:["maison-shop.png","maison-product.png"] // more Maison screenshots
};
/* ======================== */

var SG=["Social media graphics","Flyers and promotional posters","Menus and price lists","Digital invitations","Business cards","Basic brand identity","YouTube thumbnails"];
var SW=["Business websites","Portfolio websites","Landing pages","Service websites","Event websites","Multi-page websites","Website redesigns"];
var STEPS=[
["Enquire","Tell us about your project through our enquiry form."],
["Plan","We’ll review your requirements, discuss the project scope and identify what is needed."],
["Confirm","You’ll receive a quotation outlining the agreed services, price, timeline and terms."],
["Create","Once the project is confirmed and any agreed deposit has been received, work begins."],
["Review","You’ll receive a preview to review within the agreed revision allowance."],
["Deliver","After approval and settlement of the agreed balance, we’ll prepare and deliver the final files or website handover."]];
var PRICES=[["Social media post",80],["3 social media posts",210],["Business flyer",120],["YouTube thumbnail",80],["Digital invitation",100]];
var FAQ=[
["How do I place an order?","Complete our project enquiry form. We’ll review your request and contact you about the next steps."],
["Does submitting an enquiry confirm an order?","No. An order is only confirmed once the project scope, quotation, timeline and payment terms have been agreed."],
["How long will my project take?","Turnaround depends on the service and project requirements. Your estimated timeline will be included in the quotation."],
["How many revisions are included?","The agreed number of revision rounds will be stated in your quotation. Our suggested standard is two rounds for suitable projects."],
["Do you create custom websites?","Yes. Website projects are discussed and quoted according to the required pages, functionality and design."],
["Are domain and hosting costs included?","Not automatically. Any domain, hosting or third-party expenses will be explained in the quotation."],
["Can I request extra work after the project starts?","Yes. Additional work will be discussed and quoted before it is undertaken."],
["How will I receive my work?","Graphic design files are delivered digitally in the agreed formats. Website delivery arrangements are confirmed for each project."],
["Are the portfolio projects real clients?","No. Our current portfolio shows fictional brand concepts created to demonstrate our design and development skills."]];
var EXPECT=[
["Clear communication","You’ll know the scope, price and timeline before work begins."],
["Agreed revisions","Revision rounds are stated in your quotation."],
["Considered details","Clean layouts, careful typography and purposeful design."],
["Digital delivery","Final files or website handover once the agreed balance is settled."]];
var READY=["What you need (for example a flyer, a logo or a website)","Your business name or idea","Any text, logo or photos you want included","Links to designs or websites you like","Your preferred deadline","Your budget in Rands, if you have one"];

var PROJ=[
{id:1,t:"Maison Botanique",cat:["Website Design","Brand Concepts"],sub:"A fictional skincare brand website",
 d:"A fictional skincare brand website designed and developed by Novelle Creative.",
 more:"A multi-page website concept with a shop, ingredient pages, a journal and a contact form, built to show responsive design, a demonstration shopping cart and scroll animations.",
 svc:"Website design · UI design · Front-end development",type:"Personal portfolio concept",
 cover:CONFIG.maisonCover,
 shots:[[CONFIG.maisonCover,"Home page"],[CONFIG.maisonShots[0],"Shop page"],[CONFIG.maisonShots[1],"Product page"]],
 link:"https://bus-i001.github.io/maison-botanique/"},
{id:2,t:"The Sunday Table",cat:["Graphic Design","Brand Concepts"],sub:"A fictional café brand concept",
 d:"A fictional café branding project exploring elegant, minimal graphic design through a coordinated promotional post, café menu and grand-opening flyer.",
 more:"The collection uses warm ivory, muted sage and refined typography to create a welcoming visual identity.",
 svc:"Graphic design, promotional design and menu layout",type:"Fictional portfolio concept",
 cover:CONFIG.sundayPost,
 shots:[[CONFIG.sundayPost,"Instagram post"],[CONFIG.sundayMenu,"Café menu"]],
 note:"The grand-opening flyer is still in progress and will be added soon."}];

var PAGES={
home:["Novelle Creative — Design with intention","Elegant graphic designs and modern websites that bring your ideas and brand vision to life."],
services:["Services — Novelle Creative","Graphic design and website design services tailored to your project."],
portfolio:["Portfolio — Novelle Creative","Selected fictional brand concepts and website demonstrations by Novelle Creative."],
about:["About — Novelle Creative","Novelle Creative is a developing creative studio focused on graphic design and website design."],
process:["Our Process — Novelle Creative","From enquiry to delivery: how a Novelle Creative project works."],
pricing:["Pricing — Novelle Creative","Starter prices for graphic design and quotations for website projects."],
faq:["FAQ — Novelle Creative","Answers to common questions about ordering, timelines, revisions and delivery."],
contact:["Work With Us — Novelle Creative","Submit a project enquiry to Novelle Creative."],
privacy:["Privacy Policy — Novelle Creative","How Novelle Creative handles the information you share."],
terms:["Terms and Conditions — Novelle Creative","The terms that apply to Novelle Creative services."]};

function head(e,t,i){return '<div class="eyebrow">'+e+'</div><h2>'+t+'</h2>'+(i?'<p class="lead">'+i+'</p>':'')}
function list(a){return '<ul class="tick">'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'}
function cta(){return '<section class="sec cta"><div class="wrap center"><div class="eyebrow">Work with us</div><h2>Let’s create something meaningful.</h2><p class="lead">Have an idea or project in mind? We’d love to hear what you’re planning.</p><p style="margin-top:24px"><a class="btn lt fill" href="#contact">Start a Project</a></p></div></section>'}
function thumb(p){return '<div class="th"><span class="sc">'+p.t+'</span><small>'+p.type+'</small><img src="'+p.cover+'" alt="'+p.t+' cover" loading="lazy" onerror="this.remove()"></div>'}
function pcard(p){return '<a class="pc" data-c="'+p.cat.join('|')+'" href="#project-'+p.id+'">'+thumb(p)+'<div class="pb"><span class="badge">Concept project</span><div class="tag">'+p.cat.join(' · ')+'</div><h3>'+p.t+'</h3><p>'+p.sub+'</p><span class="more">View project →</span></div></a>'}

function home(){return '<section class="hero"><div class="wrap"><div class="eyebrow">Novelle Creative · Design with intention</div><h1>Thoughtful design. <em>Beautifully brought to life.</em></h1><p class="lead">We create elegant graphic designs and modern websites that help bring your ideas and brand vision to life.</p><a class="btn lt fill" href="#services">Explore Our Services</a><a class="btn lt" href="#portfolio">View Our Work</a></div></section>'+
'<section class="sec"><div class="wrap split"><div>'+head('Introduction','Creative services, considered.')+'</div><div><p class="lead">At Novelle Creative, we believe that good design is more than appearance. It’s about communicating ideas clearly, creating meaningful experiences and bringing a brand’s vision to life through thoughtful design.</p></div></div>'+
'<div class="wrap"><div class="grid"><div class="card"><div class="num">01</div><h3>Graphic Design</h3><p>From promotional graphics to business essentials, we create considered visual designs that help your brand communicate with confidence.</p><p><a class="btn" href="#services">Learn more</a></p></div><div class="card"><div class="num">02</div><h3>Website Design</h3><p>We design and develop modern, responsive websites that introduce your business, showcase your services and create a welcoming online presence.</p><p><a class="btn" href="#services">Learn more</a></p></div></div></div></section>'+
'<section class="sec alt"><div class="wrap">'+head('Portfolio','A selection of our work.','Explore selected design concepts and website projects created to demonstrate our creative approach and capabilities.')+'<div class="grid">'+PROJ.map(pcard).join('')+'</div><a class="btn" href="#portfolio">View all work</a></div></section>'+
'<section class="sec"><div class="wrap">'+head('What you can expect','Working with Novelle Creative.')+'<div class="grid">'+EXPECT.map(function(x){return '<div class="card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>'}).join('')+'</div></div></section>'+cta()}

function services(){return '<section class="pagehead"><div class="wrap">'+head('Services','Creative solutions for your ideas.','Whether you’re building a brand, promoting a service or creating your online presence, Novelle Creative offers thoughtful design solutions tailored to your project.')+'</div></section>'+
'<section class="sec"><div class="wrap"><div class="grid"><div class="card"><div class="num">01</div><h3>Graphic Design</h3><p>We create visual materials that help communicate your brand and message clearly.</p><p style="margin-top:16px"><b>Services include:</b></p>'+list(SG)+'<a class="btn fill" href="#contact">Enquire About Graphic Design</a></div>'+
'<div class="card"><div class="num">02</div><h3>Website Design</h3><p>We design and develop modern websites that help businesses establish and present their online presence.</p><p style="margin-top:16px"><b>Services include:</b></p>'+list(SW)+'<a class="btn fill" href="#contact">Enquire About Website Design</a></div></div>'+
'<p class="note">Website features, hosting, domains, integrations and third-party costs are discussed and quoted according to each project.</p></div></section>'+cta()}

function portfolio(){var c=["All","Graphic Design","Website Design","Brand Concepts"];
return '<section class="pagehead"><div class="wrap">'+head('Portfolio','Ideas brought to life.','Explore our selected work, including fictional brand concepts and website demonstrations created to showcase our design and development capabilities.')+
'<div class="filters">'+c.map(function(x,i){return '<button data-f="'+x+'" class="'+(i?'':'on')+'">'+x+'</button>'}).join('')+'</div></div></section>'+
'<section class="sec" style="padding-top:20px"><div class="wrap"><div class="grid" id="pgrid">'+PROJ.map(pcard).join('')+'</div>'+
'<p class="note"><b>Portfolio disclosure:</b> Concept projects are clearly identified. Fictional brands, sample products, prices and business information are used for demonstration purposes and do not represent real clients or operating businesses.</p></div></section>'+cta()}

function project(id){var p=PROJ.filter(function(x){return x.id==id})[0];if(!p)return home();
var shots='<div class="shots">'+p.shots.map(function(s){return '<figure style="margin:0"><img src="'+s[0]+'" alt="'+p.t+' — '+s[1]+'" loading="lazy" onerror="this.parentNode.remove()"><figcaption class="tag" style="margin-top:8px">'+s[1]+'</figcaption></figure>'}).join('')+'</div>';
var btn=p.link?'<a class="btn fill" href="'+p.link+'" target="_blank" rel="noopener">Visit the live concept ↗</a>':'';
return '<section class="pagehead"><div class="wrap"><a class="back" href="#portfolio">← Back to portfolio</a><span class="badge">Concept project</span>'+head(p.cat.join(' · '),p.t,p.d)+'<p class="lead" style="margin-top:14px">'+p.more+'</p></div></section>'+
'<section class="sec" style="padding-top:20px"><div class="wrap">'+shots+'<div class="meta"><div><b>Category</b>'+p.cat.join(' · ')+'</div><div><b>Services demonstrated</b>'+p.svc+'</div><div><b>Project type</b>'+p.type+'</div></div>'+(p.note?'<p class="note">'+p.note+'</p>':'')+btn+
'<p class="note"><b>Concept-project disclosure:</b> This is a fictional brand concept created by Novelle Creative to demonstrate design skills. It is not a real client or operating business, and any products, prices or details shown are for demonstration only.</p></div></section>'+cta()}

function about(){return '<section class="pagehead"><div class="wrap">'+head('About','A thoughtful approach to creative work.')+'</div></section>'+
'<section class="sec"><div class="wrap split"><div><p class="lead">Novelle Creative is a developing creative studio focused on graphic design and website design.</p><p class="lead" style="margin-top:16px">We believe in clean visuals, considered details and purposeful digital experiences. Our approach combines creativity with practical thinking to create designs that communicate clearly and reflect each project’s individual vision.</p><p class="lead" style="margin-top:16px">From a single promotional graphic to a multi-page website, our aim is to approach every project with care, clarity and intention.</p></div>'+
'<div><div class="grid" style="margin:0;grid-template-columns:1fr 1fr">'+["Clarity","Care","Intention","Craft"].map(function(v){return '<div class="card"><h3>'+v+'</h3></div>'}).join('')+'</div></div></div></section>'+
'<section class="sec alt"><div class="wrap center"><p class="quote">Design with intention. Create with purpose.</p></div></section>'+cta()}

function process(){return '<section class="pagehead"><div class="wrap">'+head('Our Process','A clear process. A considered result.')+'</div></section><section class="sec"><div class="wrap"><div class="grid">'+STEPS.map(function(s,i){return '<div class="card"><div class="num">0'+(i+1)+'</div><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div>'}).join('')+'</div><a class="btn fill" href="#contact">Start a Project</a></div></section>'}

function pricing(){return '<section class="pagehead"><div class="wrap">'+head('Pricing','Thoughtful design, clear pricing.','Our graphic design services have starter prices, while website projects are quoted according to their requirements.')+'</div></section>'+
'<section class="sec"><div class="wrap"><h3>Graphic design starter prices</h3><table><tr><th>Service</th><th>Starting from</th></tr>'+PRICES.map(function(r){return '<tr><td>'+r[0]+'</td><td class="p">R'+r[1]+'</td></tr>'}).join('')+'</table>'+
'<div class="grid"><div class="card"><h3>Website projects</h3><p>Website projects are quoted according to their requirements. Submit your project details and request a quotation.</p><p><a class="btn fill" href="#contact">Request a quotation</a></p></div><div class="card"><h3>Other graphic design</h3><p>Menus, price lists, business cards and brand identity are quoted per project.</p><p><a class="btn" href="#contact">Ask about a project</a></p></div></div>'+
'<p class="note">The final quotation depends on the agreed scope, complexity, content, features and delivery requirements. Third-party costs such as domains, hosting, paid software and external integrations are quoted separately where applicable.</p></div></section>'}

function faq(){return '<section class="pagehead"><div class="wrap">'+head('FAQ','Questions, answered.')+'</div></section><section class="sec"><div class="wrap">'+FAQ.map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>'}).join('')+'<p style="margin-top:34px"><a class="btn fill" href="#contact">Still have a question? Get in touch</a></p></div></section>'}

function contact(){return '<section class="pagehead"><div class="wrap">'+head('Work with us','Let’s talk about your project.','Tell us what you have in mind. Complete our project enquiry form and we’ll review your requirements before getting back to you.')+
'<p style="margin-top:22px"><a class="btn fill" href="'+CONFIG.form+'" target="_blank" rel="noopener">Submit a Project Enquiry</a></p></div></section>'+
'<section class="sec" style="padding-top:20px"><div class="wrap split"><div><h3>Before you enquire</h3><p class="lead" style="font-size:.95rem">It helps to have these ready:</p>'+list(READY)+'</div><div><div class="card"><h3>Good to know</h3><p>Submitting an enquiry does not confirm an order. Work only begins after the project scope, quotation, timeline and payment terms have been agreed.</p><p>Your details are handled as described in our <a href="#privacy"><u>Privacy Policy</u></a>.</p><p>Prefer email? Write to <a href="mailto:'+CONFIG.email+'"><u>'+CONFIG.email+'</u></a>. For a quotation, the enquiry form is best.</p></div></div></div>'+
'<div class="wrap"><h3 style="margin-top:50px">Project enquiry form</h3><iframe class="frame" src="'+CONFIG.form+'?embedded=true" title="Project enquiry form" loading="lazy">Loading…</iframe><p class="note">If the form does not appear above, use the “Submit a Project Enquiry” button. We look forward to hearing about your ideas.</p></div></section>'}

function privacy(){return '<section class="pagehead"><div class="wrap">'+head('Legal','Privacy Policy','Last updated: 6 December 2026')+'</div></section><section class="sec"><div class="wrap legal">'+
'<h3>Who we are</h3><p>Novelle Creative is a developing creative studio offering graphic design and website design. This policy explains how we handle the information you share through this website.</p>'+
'<h3>What we collect</h3><p>We only collect what you choose to submit in our enquiry form or send by email, such as your name, email address, the service you need, your business name (optional), a project description, an optional budget and deadline, and any reference links you provide.</p>'+
'<h3>How we use it</h3><p>We use your details to respond to your enquiry, understand your requirements, prepare a quotation and manage a project if you go ahead. We do not sell your information or use it for unrelated marketing.</p>'+
'<h3>How enquiries reach us</h3><p>Enquiries are submitted through a Google Form or by email. Google processes that information under its own privacy policy, and we receive your answers in our Google account.</p>'+
'<h3>This website</h3><p>This website does not use its own cookies or analytics. It is hosted on GitHub Pages and loads fonts from Google Fonts, so those providers may receive technical information such as your IP address when you visit.</p>'+
'<h3>Keeping your information</h3><p>We keep enquiry and project information only for as long as needed to respond, deliver the work and keep reasonable business records. You can ask us to delete your information at any time.</p>'+
'<h3>Your rights</h3><p>You may ask to see, correct or delete the personal information we hold about you. We aim to handle personal information in line with South Africa’s Protection of Personal Information Act (POPIA).</p>'+
'<h3>Children</h3><p>This website is not directed at children under 18.</p>'+
'<h3>Changes and contact</h3><p>We may update this policy and will change the date above when we do. To contact us about your information, use our <a href="#contact"><u>enquiry form</u></a> or email '+CONFIG.email+'.</p></div></section>'}

function terms(){return '<section class="pagehead"><div class="wrap">'+head('Legal','Terms and Conditions','Last updated: 6 December 2026')+'</div></section><section class="sec"><div class="wrap legal">'+
'<h3>1. About these terms</h3><p>These terms apply to services provided by Novelle Creative (graphic design and website design). By confirming a quotation you agree to them.</p>'+
'<h3>2. Enquiries and quotations</h3><p>Submitting an enquiry does not confirm an order. A project is confirmed once the scope, price, timeline and payment terms in a quotation have been agreed.</p>'+
'<h3>3. Payment</h3><p>Work begins once the project is confirmed and any agreed deposit has been re
