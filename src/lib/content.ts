export type ContentSection = { id: string; type: string; title: string; body: string; image_url?: string; enabled: boolean };
export type PageContent = { slug: string; title: string; status: 'draft'|'published'; sections: ContentSection[] };

export const initialPages: PageContent[] = [
 {slug:'home',title:'Homepage',status:'published',sections:[
  {id:'hero',type:'hero',title:'Department of Mathematics',body:'Chittagong College · Established 1869',enabled:true},
  {id:'welcome',type:'welcome',title:'Welcome to the Department',body:'Mathematics is a language of reason, structure and discovery. We support students in developing clear thinking, rigorous problem-solving and a lasting curiosity about the world.',enabled:true},
  {id:'programmes',type:'cards',title:'Explore Our Programmes',body:'Honours programme|Masters programme|Meet our faculty',enabled:true},
  {id:'spotlight',type:'news',title:'Spotlight & Department News',body:'Student achievements|Faculty research|Department events',enabled:true},
  {id:'statistics',type:'stats',title:'Our Department',body:'1869~Year of college establishment|∞~Questions worth exploring|01~Community of mathematical learners',enabled:true}
 ]},
 {slug:'why-mathematics',title:'Why Mathematics?',status:'published',sections:[{id:'intro',type:'text',title:'Why study mathematics?',body:'Mathematics develops data literacy, creative problem-solving, abstraction, logical reasoning and the ability to model real-world systems.',enabled:true}]},
 {slug:'honours',title:'Undergraduate (Honours)',status:'draft',sections:[{id:'overview',type:'text',title:'B.Sc. Honours',body:'Official programme information will be added by the department.',enabled:true}]},
 {slug:'masters',title:'Postgraduate (Masters)',status:'draft',sections:[{id:'overview',type:'text',title:'M.Sc. Programme',body:'Official programme information will be added by the department.',enabled:true}]},
 {slug:'research',title:'Research',status:'draft',sections:[{id:'overview',type:'text',title:'Research Highlights',body:'Research areas, publications, seminars and academic activities.',enabled:true}]},
 {slug:'faculty',title:'Faculty & Staff',status:'published',sections:[{id:'directory',type:'directory',title:'Our Faculty',body:'Faculty profiles will be managed from the administrator panel.',enabled:true}]},
 {slug:'news',title:'News & Events',status:'published',sections:[{id:'feed',type:'news',title:'Department News',body:'News, notices, seminars and events.',enabled:true}]},
 {slug:'resources',title:'Resources',status:'draft',sections:[{id:'links',type:'text',title:'Student Resources',body:'Academic resources, scholarships, careers and research opportunities.',enabled:true}]},
 {slug:'about',title:'About Us',status:'published',sections:[{id:'history',type:'text',title:'About the Department',body:'History, mission and contact information will be maintained by authorized administrators.',enabled:true}]}
];
