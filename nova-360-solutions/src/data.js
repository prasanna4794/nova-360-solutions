export const CO = {
  name: 'Nova 360 Solutions',
  address: 'B36, 4th Floor, Ragamalika Apartments, Jeevarathinam Nagar, Adyar, Chennai - 600020',
  phone: '9940127167', email: 'bharath@nova360.in', wa: '919940127167',
};
export const waLink = (t = 'Hello Nova 360 Solutions, I would like to know more about your manpower and staffing services.') =>
  `https://wa.me/${CO.wa}?text=${encodeURIComponent(t)}`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CO.address)}`;

export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(CO.address)}&output=embed`;

export const NAV = [['home','Home'],['about','About Us'],['services','Services'],['projects','Projects'],['openings','Openings'],['industries','Industries'],['why','Why Choose Us'],['contact','Contact']];

export const SERVICES = [
  ['fa-computer','Technology & IT Services','End-to-end hardware solutions, software implementation, and IT infrastructure support.'],
  ['fa-people-group','General Manpower Supply','Dependable workforce for everyday operational needs across your sites.'],
  ['fa-industry','Factory and Industrial Manpower','Shop-floor manpower for plants, units and industrial facilities.'],
 ['fa-user-gear','Skilled Manpower Supply','Trained, experienced technicians and tradespeople for specialised roles.'],
 ['fa-helmet-safety','Unskilled Manpower Supply','Reliable helpers and labour support for general tasks.'],
 ['fa-screwdriver-wrench','Semi-Skilled Workers','Workers with hands-on experience for assisted technical tasks.'],
 ['fa-wrench','Mechanical Engineers','Engineers for maintenance, production and mechanical projects.'],
 ['fa-laptop-code','IT and Technical Staffing','Developers, testers, support engineers and technical professionals.'],
 ['fa-gears','Production Operators','Operators who keep your production lines running to schedule.'],
 ['fa-microchip','Machine Operators','Personnel for CNC, lathe, press and other machine operations.'],
 ['fa-bolt','Electrical Engineers','Qualified engineers for installation, maintenance and projects.'],
  ['fa-shield-halved','Security and Housekeeping Staff','Security personnel and housekeeping teams for your premises.'],
 ['fa-briefcase','Office and Administrative Staff','Front office, data entry, admin and back office staff.'],
 ['fa-headset','Workforce Support Services','Coordination that keeps your deployed workforce on track.'],
 ['fa-file-signature','Contract Staffing','Flexible, fixed-term teams for project and seasonal demand.'],
 ['fa-user-check','Permanent Recruitment','End-to-end hiring support for long-term positions.'],
 ['fa-warehouse','Warehouse and Logistics Manpower','Pickers, packers, loaders and inventory staff.'],

];
export const CATEGORIES = [
 ['Skilled Workers','Experienced tradespeople such as welders, fitters and electricians.'],
 ['Unskilled Workers','Helpers and general labour for loading, cleaning and support.'],
 ['Semi-Skilled Workers','Workers with practical training for assisted technical tasks.'],
 ['Factory Workers','Shop-floor staff for assembly, packing and line support.'],
 ['Production Operators','Line operators for manufacturing and process work.'],
 ['Machine Operators','Operators for CNC, VMC, lathe, press and moulding machines.'],
 ['Electrical Engineers','Engineers for electrical design, testing and maintenance.'],
 ['Mechanical Engineers','Engineers for production, maintenance and quality work.'],
 ['IT Professionals','Developers, testers, support and infrastructure staff.'],
 ['Supervisors','Shift and line supervisors to lead teams on the ground.'],
 ['Warehouse Workers','Pickers, packers, loaders and inventory assistants.'],
 ['Security Personnel','Trained guards for premises, gates and facilities.'],
 ['Housekeeping Staff','Cleaning and facility upkeep teams for offices and sites.'],
 ['Office Staff','Receptionists, data entry, admin and accounts support.'],
];
export const INDUSTRIES = [
 ['fa-industry','Manufacturing'],['fa-car','Automotive'],['fa-compass-drafting','Engineering'],['fa-trowel-bricks','Construction'],
 ['fa-code','Information Technology'],['fa-heart-pulse','Healthcare'],['fa-truck-fast','Logistics and Warehousing'],
 ['fa-store','Retail'],['fa-bell-concierge','Hospitality'],['fa-building','Corporate Offices'],
];
export const WHY = [
 ['fa-handshake','Reliable Manpower Solutions','Consistent support you can plan your team around.'],
 ['fa-bullseye','Industry-Focused Recruitment','Sourcing shaped by the needs of your sector.'],
 ['fa-user-graduate','Skilled and Qualified Workforce','Candidates screened for relevant skills and experience.'],
 ['fa-sliders','Flexible Staffing Options','Contract, temporary or permanent, as your needs change.'],
 ['fa-clock','Timely Workforce Support','Responsive coordination when requirements are urgent.'],
 ['fa-users-viewfinder','Client-Focused Approach','We listen first, and recommend what fits your requirement.'],
 ['fa-medal','Quality-Oriented Recruitment','Careful screening and shortlisting at every stage.'],
 ['fa-diagram-project','Professional Coordination','Clear communication from enquiry to deployment.'],
];
export const PROCESS = [
 ['Understand Client Requirements','We discuss roles, volumes, locations and timelines.'],
 ['Identify Workforce Needs','We define skills, experience and shift patterns.'],
 ['Source Suitable Candidates','We search our network and channels for fitting profiles.'],
 ['Screening and Shortlisting','Candidates are screened and a shortlist is prepared.'],
 ['Client Selection','You review and select the candidates you prefer.'],
 ['Workforce Deployment','Selected people are onboarded and deployed to site.'],
];
export const FAQ = [
 ['What manpower services does Nova 360 Solutions provide?','We supply general, skilled, semi-skilled and unskilled workers, factory and industrial workers, operators, engineers, IT and technical staff, warehouse, security, housekeeping and office staff, along with contract staffing and permanent recruitment.'],
 ['Do you provide skilled and unskilled workers?','Yes. You can request skilled, semi-skilled or unskilled workers based on the roles you need to fill.'],
 ['Can companies request factory and industrial workers?','Yes. We support manufacturing and industrial units with production operators, machine operators, helpers and supervisors.'],
 ['Do you provide contract staffing?','Yes. We offer contract staffing for project-based or seasonal needs, as well as permanent recruitment for long-term roles.'],
 ['Can we request a specific number of employees?','Yes. Mention the headcount in the enquiry form and our team will review feasibility and timelines with you.'],
 ['How can companies submit manpower requirements?','Use the Employer Enquiry form on this page. It opens WhatsApp or your email app with your details filled in, so you can review and send them to us.'],
 ['How can we contact Nova 360 Solutions?','Call 9940127167, email bharath@nova360.in, message us on WhatsApp, or visit our Adyar, Chennai office.'],
];
export const INDUSTRY_OPTS = ['Manufacturing','Automotive','Engineering','Construction','Information Technology','Healthcare','Logistics','Retail','Hospitality','Corporate','Other'];
export const CATEGORY_OPTS = ['Skilled Workers','Unskilled Workers','Semi-Skilled Workers','Factory Workers','Production Operators','Machine Operators','Electrical Engineers','Mechanical Engineers','IT Professionals','Supervisors','Warehouse Workers','Security Guards','Housekeeping Staff','Office Staff','Other'];
