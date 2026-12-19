# Product Recommendation AI

A React chatbot that suggests products (Jeans, T-Shirt, Laptop, Smartphone, Headphones) based on the user's budget. Replies come from predefined JSON files, and the user can give feedback at every stage of the conversation.

**Live demo:** https://xproductrecommai-xi.vercel.app

## Features
- Quick suggestion cards and a free-text input (`Please tell me about your query!`)
- Multi-turn flow: product, then budget range (e.g. `500 - 1000`), then recommendations
- Fallback reply for unknown queries: `Sorry, I did not understand your query!`
- Thumbs up / thumbs down on every AI reply (visible on hover). Thumbs up opens a 5-star rating, thumbs down opens a "Provide Additional Feedback" modal
- End-of-conversation 5-star rating and written feedback
- Save conversations, plus "Want new suggestion?" which saves and resets the chat
- Past Conversations page at `/history` with a Filter by rating dropdown
- Light / Dark mode (remembered after refresh)
- Responsive layout with a collapsible sidebar on mobile
- Data persisted in `localStorage` (`conversations`, `currentChat`, `theme`)

## Tech stack
React 18, React Router 6, Context API, plain CSS (CSS variables for theming), deployed on Vercel.

## Project structure