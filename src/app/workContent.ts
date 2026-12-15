import type { WorkSlug } from '@/app/works';

/** The body of each work page, written in Markdown. Images live in `public/work`. */
export const WORK_CONTENT: Record<WorkSlug, string> = {
    perspective: `After around three years at Styla I had strengthened my frontend skills and grown more and more interested in everything around them. I felt like I should put that knowledge to work and found the perfect opportunity to do just that at Perspective.

## From agency to SaaS

In 2017 Perspective was a digital marketing agency with clients like Mercedes Benz, Coca Cola and Zalando. The plan was to turn it into a SaaS startup, building software for creating mobile first funnels with marketing features with ease. And that's where I came in.

## Founding engineer

I joined as a founding engineer with a focus on frontend and design. Getting to build a whole new product from scratch is every engineer's dream. Together with another very talented developer and the design team we drafted and built "Perspective Studio" on a MERN stack (MongoDB, Express, React, Node.js) and knocked out an MVP within the first couple of months. During this time I learned a lot about cleanly setting up a new architecture and about the workflows and coding rules a young team needs.

![The Perspective funnel editor](/work/perspective-editor.png)

## Leading the frontend

As the product and the company grew, I became Lead Frontend Engineer and started leading the frontend team. Today we serve more than 5,000 paying customers.

## Team lead in the age of AI

Now I'm a team lead, and the job has changed once more. I'm navigating the transition to AI driven workflows with my team, while we figure out what building software looks like in the new age of AI products.`,
    styla: `After working for tape.tv I decided to stay in the glooming Berlin Startup world and joined a small company which would later be called Styla - settings sails to conquer the online magazine and content commerce market on an international scope as a SaaS.

## Joining a small team

I became part of 10-man-sized team (including founders) sitting in a shared office, drinking Club Mate. The startup vibe was real and I felt very much at home. I quickly found my role in the 5-man-sized development team as a Frontend Developer. Since the main application was also written in Backbone.js I began implementing new features and core improvements soon after.

![Screenshot of the Styla software embedded in a website](/work/styla-magazine.png)

## Websites for clients

Since being a SaaS there is always work for specific clients involved. I ended up building entire websites from scratch for clients like Ludwigbeck, Boohoo and PKZ. All of them are built with OctoberCMS, a very flexible CMS based on PHP, and hosted via AWS. Additionally for Ludwigbeck I was also responsible for the entire UI/UX design and integration of their existing Brand and Events APIs.

## Going full-stack

We greatly improved our infrastructure by splitting our service up in multiple micro services, mostly running on Node.js and React.js. My job was to develop, improve and maintain some of those services as a full-stack developer, improve our technical SEO capabilities and help clients implement our software. As everyone in the company I was involved in developing a completely new layout engine for our magazines, using a machine learning approach.

## Moving on

I left Styla in mid 2017 looking for a new, green-field challenge over at perspective.co.`,
    tapetv: `When I started working at tape.tv in 2012, tape 2.5 was just released and the whole application was still based on Flash and did not have a mobile version. It was a mess.

## Getting rid of Flash

In order to get rid of Flash I worked closely with many product managers to get rid of old parts of the platform and replace them with modern HTML5 solutions. This often involved rethinking and redesigning whole structures of the platform. I was also involved in designing and implementing single purpose websites for certain events at this time.

![A screenshot of the tape.tv website](/work/tapetv-website.jpg)

## A mobile version, guerilla style

In a guerilla action in early 2013 two other colleagues and me decided to finally create a sufficient mobile version of the site on our own, which should include the whole catalogue of videos, search, filtering and basic navigation. My role was designing the whole thing from scratch and implementing certain frontend related parts of the app. The project turned out be a great success and increased traffic dramatically at that time.

![Three iPhones next to each other showing different screenshots of the tape.tv app](/work/tapetv-mobile.png)

## Starting over with Amen

Everything changed when tape.tv acquired Amen in 2013. We decided to rebuild the whole product from scratch and I worked as a frontend developer and designer together with the former Amen Team and their founders Florian Weber (CTO) and Felix Petersen (CEO of Amen). During that time my skills in Ruby on Rails, Backbone.js, test driven development (TDD) and overall UX/UI design improved rapidly and I learned a lot thanks to a great, experienced team.

## Motion work

Besides all that I also did some motion works including the opening sequence of the Vodafone sponsored show The Night Starts Here.

![The opening sequence of The Night Starts Here](https://vimeo.com/35758324)

## The end of tape.tv

tape.tv had a good run, but went out of business in November 2016.`,
};
