/**
 * Asset URLs and Image Management
 * 
 * These are temporary URLs from Figma and will expire in 7 days.
 * To make the project production-ready:
 * 
 * 1. Download images from the Figma design
 * 2. Place them in src/assets/ directory
 * 3. Replace the URL strings with ES module imports:
 *    
 *    BEFORE:
 *    export const imgEarthGlobe = "https://www.figma.com/api/mcp/asset/..."
 *    
 *    AFTER:
 *    import imgEarthGlobe from './earth-globe.png'
 * 
 * 4. Update component imports to use these constants
 */

// Hero Section - Earth Globe
import imgEarthGlobe from '../assets/images/earth-globe.png'

// Dashboard Preview - Map Image
import imgDashboardMap from '../assets/images/dashboard-map.png'


// Use Cases - Case Study Images
export const imgCaseFloodMonitoring = "https://www.figma.com/api/mcp/asset/2c2a48f7-a03b-40c6-a684-47686bba2978"
import imgCaseFloodMonitoring from 'src/assets/case-studies/flood-monitoring.jpg'

export const imgCaseWildfireDetection = "https://www.figma.com/api/mcp/asset/8c579e60-eba1-41c6-9973-5f7dd4d12b9e"
import imgCaseWildfireDetection from 'src/assets/case-studies/wildfire-detection.png'

export const imgCaseClimateRisk = "https://www.figma.com/api/mcp/asset/00149fa0-e187-4652-bdd2-ea21b78d251f"
import imgCaseClimateRisk from 'src/assets/case-studies/climate-risk.png'

export const imgCaseInfrastructure = "https://www.figma.com/api/mcp/asset/801c6b81-145c-45c4-866a-edae86c7fd63"
import imgCaseInfrastructure from 'src/assets/case-studies/infrastructure.png'

// Icon Assets (use as needed)
export const iconArrowRight = "https://www.figma.com/api/mcp/asset/05d289e0-c73c-4e86-8349-5bed97fa3e69"
export const iconCheckmark = "https://www.figma.com/api/mcp/asset/df8541a2-92dc-4391-bb49-ce0a3a1a84b1"

/**
 * Local Assets Structure (for production)
 * 
 * src/
 * └── assets/
 *     ├── images/
 *     │   ├── earth-globe.png
 *     │   ├── dashboard-map.png
 *     │   ├── case-flood.jpg
 *     │   ├── case-wildfire.jpg
 *     │   ├── case-climate.jpg
 *     │   └── case-infrastructure.jpg
 *     └── icons/
 *         ├── arrow-right.svg
 *         └── checkmark.svg
 */
