

import { useState, useNavigate, useContext } from "react";
import { Plus, Check, AlertCircle } from "lucide-react";
import AdminHeader from "../Components/AdminHeader";
import { useNavigate } from "react-router-dom";
import { PropertyContext } from "../utils/PropertyContext";



export default function Admin() {
  const { addProperty } = useContext(PropertyContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    location: "",
    image: "",
    description: "",
    area: "",
    furnishing: "Unfurnished",
    bedrooms: "",
    bathrooms: "",
    postedBy: "Owner",
    detailInfo: {
      yearBuilt: "",
      parking: "",
      floor: "",
      maintenance: "",
      nearby: [],
      amenities: [],
      contact: "",
      virtualTour: ""
    }
  });

  const [nearbyInput, setNearbyInput] = useState("");
  const [amenityInput, setAmenityInput] = useState("");
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  // 📝 handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("detailInfo.")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        detailInfo: {
          ...prev.detailInfo,
          [key]: value
        }
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // ➕ add nearby
  const addNearby = () => {
    if (nearbyInput.trim() !== "") {
      setFormData((prev) => ({
        ...prev,
        detailInfo: {
          ...prev.detailInfo,
          nearby: [...prev.detailInfo.nearby, nearbyInput.trim()]
        }
      }));
      setNearbyInput("");
    }
  };

  // ❌ remove nearby
  const removeNearby = (place) => {
    setFormData((prev) => ({
      ...prev,
      detailInfo: {
        ...prev.detailInfo,
        nearby: prev.detailInfo.nearby.filter((p) => p !== place)
      }
    }));
  };

  // ➕ add amenity
  const addAmenity = () => {
    if (amenityInput.trim() !== "") {
      setFormData((prev) => ({
        ...prev,
        detailInfo: {
          ...prev.detailInfo,
          amenities: [...prev.detailInfo.amenities, amenityInput.trim()]
        }
      }));
      setAmenityInput("");
    }
  };

  // ❌ remove amenity
  const removeAmenity = (item) => {
    setFormData((prev) => ({
      ...prev,
      detailInfo: {
        ...prev.detailInfo,
        amenities: prev.detailInfo.amenities.filter((a) => a !== item)
      }
    }));
  };

  // 🚀 handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMessage({
        type: "success",
        text: "Property added successfully!"
      });
      navigate('/')
      addProperty(formData)
    }, 1500);
  };

  return (
    <>
      <AdminHeader></AdminHeader>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">Add New Property</h1>
            <p className="text-gray-600 mt-1">
              Fill in the details below to list a new property
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Message */}
            {message && (
              <div
                className={`p-4 rounded-xl flex items-center ${message.type === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                  }`}
              >
                {message.type === "success" ? (
                  <Check className="h-5 w-5 mr-2" />
                ) : (
                  <AlertCircle className="h-5 w-5 mr-2" />
                )}
                {message.text}
              </div>
            )}

            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Basic Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Property Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    placeholder="e.g., 2BHK Apartment in Noida"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Posted By
                  </label>
                  <select
                    name="postedBy"
                    value={formData.postedBy}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="Owner">Owner</option>
                    <option value="Broker">Broker</option>
                    <option value="Builder">Builder</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    placeholder="e.g., 2500000"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    placeholder="e.g., Sector 62, Noida"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Image URL *
                </label>
                <input
                  type="url"
                  name="image"
                  required
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Describe the property features, location benefits, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Property Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Property Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bedrooms
                  </label>
                  <input
                    type="number"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    min="1"
                    placeholder="e.g., 2"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bathrooms
                  </label>
                  <input
                    type="number"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    min="1"
                    placeholder="e.g., 2"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Year Built
                  </label>
                  <input
                    type="number"
                    name="detailInfo.yearBuilt"
                    value={formData.detailInfo.yearBuilt}
                    onChange={handleChange}
                    min="1900"
                    max="2025"
                    placeholder="e.g., 2018"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Parking
                  </label>
                  <input
                    type="text"
                    name="detailInfo.parking"
                    value={formData.detailInfo.parking}
                    onChange={handleChange}
                    placeholder="e.g., 1 covered"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Floor
                  </label>
                  <input
                    type="text"
                    name="detailInfo.floor"
                    value={formData.detailInfo.floor}
                    onChange={handleChange}
                    placeholder="e.g., 5th out of 12"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Maintenance
                  </label>
                  <input
                    type="text"
                    name="detailInfo.maintenance"
                    value={formData.detailInfo.maintenance}
                    onChange={handleChange}
                    placeholder="e.g., ₹2,000/month"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    name="detailInfo.contact"
                    value={formData.detailInfo.contact}
                    onChange={handleChange}
                    placeholder="9876543210"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Virtual Tour URL
                </label>
                <input
                  type="url"
                  name="detailInfo.virtualTour"
                  value={formData.detailInfo.virtualTour}
                  onChange={handleChange}
                  placeholder="https://example.com/virtualtour/1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Nearby Places */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Nearby Places</h3>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={nearbyInput}
                  onChange={(e) => setNearbyInput(e.target.value)}
                  placeholder="Add nearby place (e.g., Metro Station, School, etc.)"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  onKeyPress={(e) =>
                    e.key === "Enter" && (e.preventDefault(), addNearby())
                  }
                />
                <button
                  type="button"
                  onClick={addNearby}
                  className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {formData.detailInfo.nearby.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.detailInfo.nearby.map((place, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                    >
                      {place}
                      <button
                        type="button"
                        onClick={() => removeNearby(place)}
                        className="ml-2 h-4 w-4 text-purple-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Amenities */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Amenities</h3>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={amenityInput}
                  onChange={(e) => setAmenityInput(e.target.value)}
                  placeholder="Add amenity (e.g., Lift, 24x7 Security, etc.)"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  onKeyPress={(e) =>
                    e.key === "Enter" && (e.preventDefault(), addAmenity())
                  }
                />
                <button
                  type="button"
                  onClick={addAmenity}
                  className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {formData.detailInfo.amenities.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.detailInfo.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
                    >
                      {amenity}
                      <button
                        type="button"
                        onClick={() => removeAmenity(amenity)}
                        className="ml-2 h-4 w-4 text-green-600 hover:text-green-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-purple-600 text-white py-3 px-6 rounded-xl text-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Adding Property...
                  </>
                ) : (
                  <>
                    <Plus className="h-5 w-5 mr-2" />
                    Add Property
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>

  );
}




