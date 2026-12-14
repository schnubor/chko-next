import type { WorkSlug } from '@/app/works';

/**
 * Markdown that replaces the Hygraph `content` of a work page.
 * Works without an entry here keep rendering their Hygraph content.
 */
export const LOCAL_WORK_CONTENT: Partial<Record<WorkSlug, string>> = {
    perspective: `After around three years at Styla I had strengthened my frontend skills and grown more and more interested in everything around them. I felt like I should put that knowledge to work and found the perfect opportunity to do just that at Perspective.

## From agency to SaaS

In 2017 Perspective was a digital marketing agency with clients like Mercedes Benz, Coca Cola and Zalando. The plan was to turn it into a SaaS startup, building software for creating mobile first funnels with marketing features with ease. And that's where I came in.

## Founding engineer

I joined as a founding engineer with a focus on frontend and design. Getting to build a whole new product from scratch is every engineer's dream. Together with another very talented developer and the design team we drafted and built "Perspective Studio" on a MERN stack (MongoDB, Express, React, Node.js) and knocked out an MVP within the first couple of months. During this time I learned a lot about cleanly setting up a new architecture and about the workflows and coding rules a young team needs.

![The Perspective funnel editor](/work/perspective-editor.png)

## Leading the frontend

As the product and the company grew, I became Lead Frontend Engineer and started leading the frontend team. Today we serve more than 5,000 paying customers and have grown to over 40 people.

## Team lead in the age of AI

Now I'm a team lead, and the job has changed once more. I'm navigating the transition to AI driven workflows with my team, while we figure out what building software looks like in the new age of AI products.`,
};
