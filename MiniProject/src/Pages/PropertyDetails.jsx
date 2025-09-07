import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Bed, Bath, Square, Phone, Mail, Check } from 'lucide-react';
import { PropertyContext } from '../utils/PropertyContext'

export default function PropertyDetails() {
  const { id } = useParams();
  const { properties } = useContext(PropertyContext)
  const property = properties.find((p) => p.id === parseInt(id));

  const formatPrice = (price) => `₹${price.toLocaleString()}`;

  if (!property) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-bold text-red-500">Property not found</h2>
        <Link to="/" className="mt-4 text-purple-600 underline">
          Go back Home
        </Link>
      </div>
    );
  }
  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center text-purple-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Properties
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Property Image */}
          <div className="space-y-4">
            <div className="aspect-video rounded-lg overflow-hidden">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Property Information */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  {property.property_type || "Apartment"}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {property.title}
              </h1>
              <div className="flex items-center text-gray-600 mb-4">
                <MapPin className="h-5 w-5 mr-2" />
                <span className="text-lg">{property.location}</span>
              </div>
              <div className="text-4xl font-bold text-purple-600">
                {formatPrice(property.price)}
              </div>
            </div>

            {/* Property Features */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-gray-200">
              {property.bedrooms && (
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Bed className="h-6 w-6 text-gray-600" />
                  </div>
                  <div className="text-lg font-semibold text-gray-900">{property.bedrooms}</div>
                  <div className="text-sm text-gray-600">Bedrooms</div>
                </div>
              )}
              {property.bathrooms && (
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Bath className="h-6 w-6 text-gray-600" />
                  </div>
                  <div className="text-lg font-semibold text-gray-900">{property.bathrooms}</div>
                  <div className="text-sm text-gray-600">Bathrooms</div>
                </div>
              )}
              {property.area && (
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Square className="h-6 w-6 text-gray-600" />
                  </div>
                  <div className="text-lg font-semibold text-gray-900">{property.area}</div>
                  <div className="text-sm text-gray-600">sq ft</div>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            {property.detailInfo.amenities && property.detailInfo.amenities.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Amenities</h3>
                <div className="grid grid-cols-2 gap-2">
                  {property.detailInfo.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                {property.detailInfo.contact && (
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-gray-600 mr-3" />
                    <a
                      href={`tel:${property.detailInfo.contact}`}
                      className="text-purple-600 hover:text-blue-700 transition-colors"
                    >
                      {property.detailInfo.contact}
                    </a>
                  </div>
                )}
                {property.detailInfo.email && (
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-gray-600 mr-3" />
                    <a
                      href={`mailto:${property.detailInfo.email}`}
                      className="text-purple-600 hover:text-blue-700 transition-colors"
                    >
                      {property.detailInfo.email}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-6">
              <button className="w-full bg-purple-600 text-white py-3 px-6 rounded-xl text-lg font-semibold hover:bg-purple-700 transition-colors">
                Contact Agent
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
