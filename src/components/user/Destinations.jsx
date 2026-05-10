import React from 'react';

// Helper function to chunk the array into groups of 5 for column layout
const chunkArray = (array, size) => {
  const chunkedArr = [];
  for (let i = 0; i < array.length; i += size) {
    chunkedArr.push(array.slice(i, i + size));
  }
  return chunkedArr;
};

const Destinations = ({ destinations = [] }) => {
  const destinationColumns = chunkArray(destinations, 5);
  // console.log('Destination Columns:', destinationColumns);
  return (
    <section id="destinations" className="py-16 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Explore Destinations
        </h2>

        <div className="relative min-h-[24rem] bg-white rounded-2xl shadow-xl overflow-hidden p-4">
          <div id="world-map" className="absolute inset-0 h-full w-full bg-gray-200 flex items-center justify-center">
            <p className="text-gray-500">Interactive Map Area</p>
          </div>

          <div className="absolute inset-0 flex flex-wrap gap-4 p-4 overflow-auto">
            {destinationColumns.map((column, colIndex) => (
              <div key={colIndex} className="w-56 flex-shrink-0">
                <ul className="space-y-2">
                  {column.map((item, itemIndex) => (
                    <li key={`${item.t_id}-${itemIndex}`} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                      <a href={`/tours/${item.t_id}`} className="text-gray-700 hover:text-blue-600 truncate">
                        {item.dest}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Destinations;