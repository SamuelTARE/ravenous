# Ravenous (From CodeCademy)

Ravenous is a restaurant recommendation website that will let users search for local businesses by keyword and location. It is a Codecademy project, built in four parts, that replicates the core functionality of Yelp.

This is **part 1**: a static interface with mock data.

## Technologies

- React (created with Create React App)
- JavaScript
- HTML
- CSS Modules
- Jest and React Testing Library
- Git and GitHub

## Features

- Scroll through a list of businesses, each with image, name, address, category, rating and review count.
- Simulate a search by typing a search term and a location.
- Choose a sorting option: Best Match, Highest Rated or Most Reviewed.
- Responsive layout.

The search is simulated: submitting the form logs the search parameters to the browser console. The list shows mock data and does not change.

## Running the project

```bash
npm install
npm start
```

The app opens at http://localhost:3000. To run the tests, use `npm test`.

## Future work

- Get real results from the [Yelp API](https://docs.developer.yelp.com/reference/v3_business_search), using the `term`, `location` and `sort_by` parameters.
- Add Yelp API authentication without exposing the key in the repository.
- Add filtering options.
- Replace the placeholder images with business photos.
