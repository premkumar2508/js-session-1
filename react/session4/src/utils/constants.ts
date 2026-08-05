export const MIN_SCORE = 0;
export const MAX_SCORE = 100;

//Where did this magic number come from? What assumption does naming it make explicit?
//The numbers 0 and 100 were hardcoded inside the form validation. Extracting them makes the business rule explicit: scores are strictly percentages.