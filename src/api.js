// Mock data simulating your database tables
const categories = [
  { cat_id: 1, cat_name: "Adventure" },
  { cat_id: 2, cat_name: "Beaches" },
  { cat_id: 3, cat_name: "Mountains" },
  { cat_id: 4, cat_name: "Cultural" },
];

const tours = [
  { t_id: 1, cat_id: 3, duration: 7, s_date: "2025-09-15", title: "Himalayan Adventure", image_path: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0" },
  { t_id: 2, cat_id: 2, duration: 5, s_date: "2025-10-20", title: "Goa Beach Paradise", image_path: "https://images.unsplash.com/photo-1590372728465-02758171161a" },
  { t_id: 3, cat_id: 4, duration: 6, s_date: "2025-11-01", title: "Rajasthan Royal Tour", image_path: "https://images.unsplash.com/photo-1597246297537-6872a0c5c7c0" },
  { t_id: 4, cat_id: 1, duration: 8, s_date: "2025-09-25", title: "Rishikesh River Rafting", image_path: "https://images.unsplash.com/photo-1605648916298-95a73a39343a" },
  { t_id: 5, cat_id: 3, duration: 4, s_date: "2025-12-10", title: "Manali Winter Escape", image_path: "https://images.unsplash.com/photo-1610255333169-99435e084363" },
];

const destinations = [
    { dest: "Himalayas", t_id: 1 },
    { dest: "Goa", t_id: 2 },
    { dest: "Rajasthan", t_id: 3 },
    { dest: "Rishikesh", t_id: 4 },
    { dest: "Manali", t_id: 5 },
    { dest: "Kerala", t_id: 1 }, // Sample data
    { dest: "Ladakh", t_id: 2 },
];

const testimonials = [
    { feedback_id: 1, feedCategory: 'Compliment', feedbk: 'The Himalayan trip was breathtaking! Everything was perfectly organized.', firstname: 'John', lastname: 'Doe' },
    { feedback_id: 2, feedCategory: 'Suggestion', feedbk: 'Loved the Goa tour. Maybe add a local cooking class to the itinerary?', firstname: 'Jane', lastname: 'Smith' },
    { feedback_id: 3, feedCategory: 'Compliment', feedbk: 'An unforgettable experience in Rajasthan. The guides were incredibly knowledgeable.', firstname: 'Peter', lastname: 'Jones' },
];


// Simulate network delay
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// API functions
export const fetchCategories = async () => {
  await sleep(500);
  return categories;
};

export const fetchTours = async (categoryId) => {
  await sleep(800);
  if (!categoryId) {
    return tours; // Return all tours if no category is selected
  }
  return tours.filter(tour => tour.cat_id === parseInt(categoryId));
};

export const fetchDestinations = async () => {
    await sleep(600);
    return destinations;
}

export const fetchTestimonials = async () => {
    await sleep(700);
    return testimonials;
}

export const submitFeedback = async (feedbackData) => {
    await sleep(1000);
    console.log("Feedback Submitted:", feedbackData);
    // In a real app, this would be a POST request.
    // We'll simulate a success response.
    return { success: true, message: "Thank you for your valuable feedback!" };
}

// Add this function to your existing src/api.js file
export const fetchTourById = async (id) => {
  await sleep(500);
  const tourId = parseInt(id);
  const tour = tours.find(t => t.t_id === tourId);
  return tour; // Returns the found tour or undefined if not found
};