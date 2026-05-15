export default function CleaningRateCard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white p-8">
          <h1 className="text-4xl font-bold tracking-tight">Sparkle & Shine Cleaning Services</h1>
          <p className="mt-2 text-lg opacity-90">
            Family-Operated Residential Cleaning Services
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <span className="bg-white/20 px-3 py-1 rounded-full">Vacuum-Assisted Cleaning</span>
            <span className="bg-white/20 px-3 py-1 rounded-full">Steam Sanitizing</span>
            <span className="bg-white/20 px-3 py-1 rounded-full">Detailed Deep Cleaning</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-6 p-8">
          {/* Basic Cleaning */}
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">Basic Cleaning</h2>
              <span className="bg-cyan-100 text-cyan-700 text-sm px-3 py-1 rounded-full font-medium">
                Regular Maintenance
              </span>
            </div>

            <div className="mt-6 space-y-4 text-gray-700">
              <div className="flex justify-between border-b pb-2">
                <span>Downstairs Only</span>
                <span className="font-semibold">Starts at ₱1,499</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Whole House</span>
                <span className="font-semibold">Starts at ₱2,000</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Extended Kitchen / Garage</span>
                <span className="font-semibold">+ ₱300–₱700</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Extra Bedroom</span>
                <span className="font-semibold">+ ₱200–₱400</span>
              </div>
              <div className="flex justify-between">
                <span>Extra Bathroom</span>
                <span className="font-semibold">+ ₱300–₱500</span>
              </div>
            </div>

            <div className="mt-6 bg-white rounded-xl p-4 border border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-2">Included:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>✔ Sweeping & Mopping</li>
                <li>✔ Vacuum Cleaning</li>
                <li>✔ Bathroom Cleaning</li>
                <li>✔ Kitchen Surface Cleaning</li>
                <li>✔ Dusting & Trash Disposal</li>
              </ul>
            </div>
          </div>

          {/* Deep Cleaning */}
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">Deep Cleaning</h2>
              <span className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full font-medium">
                Detailed Cleaning
              </span>
            </div>

            <div className="mt-6 space-y-4 text-gray-700">
              <div className="flex justify-between border-b pb-2">
                <span>Downstairs Only</span>
                <span className="font-semibold">Starts at ₱2,999</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Whole House</span>
                <span className="font-semibold">Starts at ₱3,999</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Extended Kitchen Degreasing</span>
                <span className="font-semibold">+ ₱500–₱1,500</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Extra Bedroom</span>
                <span className="font-semibold">+ ₱400–₱700</span>
              </div>
              <div className="flex justify-between">
                <span>Extra Bathroom</span>
                <span className="font-semibold">+ ₱500–₱800</span>
              </div>
            </div>

            <div className="mt-6 bg-white rounded-xl p-4 border border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-2">Included:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>✔ Steam Sanitizing</li>
                <li>✔ Detailed Bathroom Scrubbing</li>
                <li>✔ Kitchen Degreasing</li>
                <li>✔ Detailed Dust Removal</li>
                <li>✔ Vacuum Extraction</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Add-ons */}
        <div className="px-8 pb-8">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add-On Services</h2>

            <div className="grid md:grid-cols-2 gap-4 text-gray-700">
              <div className="flex justify-between border-b pb-2">
                <span>Sofa Cleaning</span>
                <span className="font-semibold">Starts at ₱700</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Mattress Cleaning</span>
                <span className="font-semibold">Starts at ₱800</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Refrigerator Interior</span>
                <span className="font-semibold">₱300+</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Window Deep Cleaning</span>
                <span className="font-semibold">₱300+</span>
              </div>
              <div className="flex justify-between">
                <span>Organizing / Decluttering</span>
                <span className="font-semibold">₱500/hr</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-900 text-gray-200 p-6 text-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p>✔ Rates may vary depending on actual condition and extensions.</p>
              <p>✔ Photos/videos may be requested for accurate quotation.</p>
            </div>

            <div className="text-right">
              <p className="font-semibold text-white">Book Your Cleaning Service Today ✨</p>
              <p>Facebook • Messenger • GCash Accepted</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
