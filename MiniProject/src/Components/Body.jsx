import { React, useState, useContext, useEffect } from 'react'
import SearchFilter from './SearchFilter'
import PropertyCard from './PropertyCard'
import { PropertyContext } from '../utils/PropertyContext'
import { animateScroll as scroll } from "react-scroll";
export default function Body() {
    const { properties, added } = useContext(PropertyContext);
    const [hasSearchResults, setHasSearchResults] = useState(false);

    useEffect(() => {
        if (added) {
            scroll.scrollToBottom({
                duration: 500,
                smooth: "easeInOutQuad"
            });
        }
    }, [added]);


    return (
        <>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div>
                    <div className='p-5 mb-12 text-center'>
                        <h1 className='text-4xl font-bold text-gray-900 mb-4'>Find Your Dream Property</h1>
                        <p className='text-lg text-gray-600 max-w-2xl mx-auto'>Discover premium properties in prime locations across India. From luxury apartments to spacious homes, find the perfect place to call home.</p>
                    </div>
                </div>

                {/* <SearchFilter ></SearchFilter> */}
                <SearchFilter onSearchStateChange={setHasSearchResults} />
                {!hasSearchResults && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {properties.map((property) => (
                            <PropertyCard key={property.id} property={property} />
                        ))}
                    </div>
                )}
            </div>
        </>
    )
}
