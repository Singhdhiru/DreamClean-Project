// locations.js or config/locations.js
export const LOCALITIES = [
   'Andheri East (400059)',
   'Andheri East (400069)',
   'Andheri East (400072)',
   'Andheri East (400096)',
   'Andheri East (400099)',
   'Andheri West (400053)',
   'Andheri West (400058)',
   'Bandra East (400051)',
   'Bandra West (400050)',
   'Borivali East (400066)',
   'Byculla East (400027)',
   'Chembur East (400071)',
   'Chembur East (400074)',
   'Churchgate (400020)',
   'Colaba (400005)',
   'Cotton Green (400033)',
   'Crawford Market (400001)',
   'Dadar East (400014)',
   'Dadar West (400028)',
   'Dharavi (400017)',
   'Dongri (400009)',
   'Fort (400023)',
   'Ganeshpuri (401206)',
   'Ghatkopar East (400075)',
   'Goregaon East (400063)',
   'Goregaon East (400065)',
   'Goregaon West (400062)',
   'Grant Road (400007)',
   'Juchandra (401205)',
   'Juhu (400049)',
   'Kalbadevi (400002)',
   'Kandarpada-Dahisar West (400068)',
   'Kandivali West (400067)',
   'Kanjurmarg East (400042)',
   'Kemps Corner (400006)',
   'Kemps Corner (400026)',
   'Khar West (400052)',
   'Kurla East (400024)',
   'Kurla West (400070)',
   'Lamington Road (400004)',
   'Lower Parel (400013)',
   'Mahim (400016)',
   'Mahalaxmi (400011)',
   'Mantralaya (400032)',
   'Masjid Bunder (400003)',
   'Matunga East (400019)',
   'Mazgaon (400010)',
   'Mumbai Central (400008)',
   'Naigaon West (401207)',
   'Nariman Point (400021)',
   'Nalasopara East (401209)',
   'Nalasopara West (401203)',
   'Parel (400012)',
   'Powai (400076)',
   'Prabhadevi (400025)',
   'Raj Bhavan (400035)',
   'Santacruz East (400029)',
   'Santacruz East (400055)',
   'Santacruz East (400098)',
   'Santacruz West (400054)',
   'Sewri (400015)',
   'Sion (400022)',
   'Tardeo (400034)',
   'Vajreshwari (401204)',
   'Vasai East (401208)',
   'Vasai West (401201)',
   'Vasai West (401202)',
   'Vile Parle East (400057)',
   'Vile Parle West (400056)',
   'Wadala East (400037)',
   'Wadala West (400031)',
   'Worli (400018)',
   'Worli Sea Face (400030)',
]

/**
 * Location and Services Configuration
 *
 * This file contains location-specific data such as service areas
 * and available services that can be customized per region.
 */

// Default service localities - can be overridden by environment variables
export const defaultLocalities = [
   'Andheri East (400059)',
   'Andheri East (400069)',
   'Andheri East (400072)',
   'Andheri East (400096)',
   'Andheri East (400099)',
   'Andheri West (400053)',
   'Andheri West (400058)',
   'Bandra East (400051)',
   'Bandra West (400050)',
   'Borivali East (400066)',
   'Byculla East (400027)',
   'Chembur East (400071)',
   'Chembur East (400074)',
   'Churchgate (400020)',
   'Colaba (400005)',
   'Cotton Green (400033)',
   'Crawford Market (400001)',
   'Dadar East (400014)',
   'Dadar West (400028)',
   'Dharavi (400017)',
   'Dongri (400009)',
   'Fort (400023)',
   'Ganeshpuri (401206)',
   'Ghatkopar East (400075)',
   'Goregaon East (400063)',
   'Goregaon East (400065)',
   'Goregaon West (400062)',
   'Grant Road (400007)',
   'Juchandra (401205)',
   'Juhu (400049)',
   'Kalbadevi (400002)',
   'Kandarpada-Dahisar West (400068)',
   'Kandivali West (400067)',
   'Kanjurmarg East (400042)',
   'Kemps Corner (400006)',
   'Kemps Corner (400026)',
   'Khar West (400052)',
   'Kurla East (400024)',
   'Kurla West (400070)',
   'Lamington Road (400004)',
   'Lower Parel (400013)',
   'Mahim (400016)',
   'Mahalaxmi (400011)',
   'Mantralaya (400032)',
   'Masjid Bunder (400003)',
   'Matunga East (400019)',
   'Mazgaon (400010)',
   'Mumbai Central (400008)',
   'Naigaon West (401207)',
   'Nariman Point (400021)',
   'Nalasopara East (401209)',
   'Nalasopara West (401203)',
   'Parel (400012)',
   'Powai (400076)',
   'Prabhadevi (400025)',
   'Raj Bhavan (400035)',
   'Santacruz East (400029)',
   'Santacruz East (400055)',
   'Santacruz East (400098)',
   'Santacruz West (400054)',
   'Sewri (400015)',
   'Sion (400022)',
   'Tardeo (400034)',
   'Vajreshwari (401204)',
   'Vasai East (401208)',
   'Vasai West (401201)',
   'Vasai West (401202)',
   'Vile Parle East (400057)',
   'Vile Parle West (400056)',
   'Wadala East (400037)',
   'Wadala West (400031)',
   'Worli (400018)',
   'Worli Sea Face (400030)',
]

// Default available services - can be overridden by environment variables
export const defaultAvailableServices = [
   'Full-Time Maid',
   'Part-Time Maid',
   'Cook',
   'Babysitter',
   'Elderly Care',
   'Japa Maid',
   'Driver',
]

// Function to get localities from environment or defaults
export const getLocalities = () => {
   return import.meta.env.VITE_SERVICE_LOCALITIES
      ? import.meta.env.VITE_SERVICE_LOCALITIES.split(',').map((locality) =>
           locality.trim()
        )
      : defaultLocalities
}

// Function to get available services from environment or defaults
export const getAvailableServices = () => {
   return import.meta.env.VITE_AVAILABLE_SERVICES
      ? import.meta.env.VITE_AVAILABLE_SERVICES.split(',').map((service) =>
           service.trim()
        )
      : defaultAvailableServices
}

// Extract just the locality names without pincodes
export const localities = LOCALITIES.map((item) => item.split(' (')[0])

// Extract just the pincodes
// export const pincodesOnly = pincodes.map(item => item.match(/\((\d+)\)/)?.[1]).filter(Boolean);

// Default export for convenience
export default {
   defaultLocalities,
   defaultAvailableServices,
   getLocalities,
   getAvailableServices,
}
