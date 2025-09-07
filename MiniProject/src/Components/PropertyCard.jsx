// import React from 'react'
// import { MapPin, Bed, Bath, Square } from 'lucide-react';
// import { Link } from 'react-router-dom';
// export default function PropertyCard({ property }) {

//   const formatPrice = (price) => {
//     if (price >= 10000000) {
//       return `₹${(price / 10000000).toFixed(2)} Cr`;
//     } else if (price >= 100000) {
//       return `₹${(price / 100000).toFixed(2)} Lac`;
//     } else {
//       return `₹${price.toLocaleString()}`;
//     }
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow overflow-hidden hover:shadow-xl transition-shadow duration-300 group transform hover:-translate-y-0.5 transition-transform">
//       <Link to={`/property/${property.id}`}>
//         <div className="relative">
//           <img
//             src={property.image}
//             alt={property.title}
//             className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
//           />
//           <div className="absolute top-3 right-3">
//             <span className="bg-purple-600 text-white px-2 py-1 rounded text-sm font-semibold">
//               {property.property_type || 'Apartment'}
//             </span>
//           </div>
//         </div>

//         <div className="p-4">
//           <div className="mb-2">
//             <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2">
//               {property.title}
//             </h3>
//             <div className="flex items-center text-gray-600 text-sm mt-1">
//               <MapPin className="h-4 w-4 mr-1" />
//               <span>{property.location}</span>
//             </div>
//           </div>

//           <div className="flex justify-between items-center mb-3">
//             <div className="text-2xl font-bold text-purple-600">
//               {formatPrice(property.price)}
//             </div>
//           </div>

//           <div className="flex items-center justify-between text-sm text-gray-600">
//             <div className="flex space-x-4">
//               {property.bedrooms && (
//                 <div className="flex items-center">
//                   <Bed className="h-4 w-4 mr-1" />
//                   <span>{property.bedrooms} BHK</span>
//                 </div>
//               )}
//               {property.bathrooms && (
//                 <div className="flex items-center">
//                   <Bath className="h-4 w-4 mr-1" />
//                   <span>{property.bathrooms}</span>
//                 </div>
//               )}
//               {property.area && (
//                 <div className="flex items-center">
//                   <Square className="h-4 w-4 mr-1" />
//                   <span>{property.area} sq ft</span>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="mt-3 pt-3 border-t border-gray-100">
//             <p className="text-sm text-gray-600 line-clamp-2">
//               {property.description}
//             </p>
//           </div>
//         </div>
//       </Link>
//     </div>
//   )
// }

import React from 'react'
import { MapPin, Bed, Bath, Square } from 'lucide-react';

export default function PropertyCard({ property }) {

  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lac`;
    } else {
      return `₹${price.toLocaleString()}`;
    }
  };

  return (
    <div className="relative bg-gradient-to-br from-white via-gray-50/50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group border border-gray-100/50 backdrop-blur-sm">
      {/* Animated gradient border */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-blue-500/20 to-purple-500/0 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
      
      {/* Glow effect on hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
      
      <div className="relative z-10 transform group-hover:-translate-y-2 transition-transform duration-500">
        <div className="relative overflow-hidden rounded-t-2xl">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Property type badge */}
          <div className="absolute top-4 right-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur opacity-60"></div>
              <span className="relative bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg backdrop-blur-sm">
                {property.property_type || 'Apartment'}
              </span>
            </div>
          </div>

          {/* Floating price tag */}
          <div className="absolute bottom-4 left-4">
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 backdrop-blur-md rounded-xl"></div>
              <div className="relative bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-white/30">
                <div className="text-lg font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {formatPrice(property.price)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* Title and location */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900 group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500 line-clamp-2">
              {property.title}
            </h3>
            <div className="flex items-center text-gray-500 hover:text-purple-600 transition-colors">
              <div className="p-1 rounded-full bg-purple-100 group-hover:bg-purple-200 transition-colors mr-2">
                <MapPin className="h-3 w-3 text-purple-600" />
              </div>
              <span className="text-sm font-medium">{property.location}</span>
            </div>
          </div>

          {/* Property details */}
          <div className="flex items-center justify-center space-x-6 py-4">
            {property.bedrooms && (
              <div className="flex flex-col items-center space-y-1 group/item">
                <div className="p-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 group-hover/item:from-purple-200 group-hover/item:to-blue-200 transition-all duration-300">
                  <Bed className="h-4 w-4 text-purple-600" />
                </div>
                <span className="text-xs font-semibold text-gray-700">{property.bedrooms} BHK</span>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex flex-col items-center space-y-1 group/item">
                <div className="p-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 group-hover/item:from-blue-200 group-hover/item:to-purple-200 transition-all duration-300">
                  <Bath className="h-4 w-4 text-blue-600" />
                </div>
                <span className="text-xs font-semibold text-gray-700">{property.bathrooms} Bath</span>
              </div>
            )}
            {property.area && (
              <div className="flex flex-col items-center space-y-1 group/item">
                <div className="p-2 rounded-full bg-gradient-to-r from-green-100 to-blue-100 group-hover/item:from-green-200 group-hover/item:to-blue-200 transition-all duration-300">
                  <Square className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-xs font-semibold text-gray-700">{property.area} sq ft</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="pt-4 border-t border-gradient-to-r from-transparent via-gray-200 to-transparent">
            <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Hover CTA */}
          <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <div className="w-full mt-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-purple-500/25">
              View Details
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}