import React from 'react'
import { X, Ruler } from 'lucide-react'

const SizeGuideModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  const sizeChart = [
    { us: '5', uk: 'J', eu: '49', mm: '15.7' },
    { us: '6', uk: 'L', eu: '51', mm: '16.5' },
    { us: '7', uk: 'N', eu: '54', mm: '17.3' },
    { us: '8', uk: 'P', eu: '56', mm: '18.2' },
    { us: '9', uk: 'R', eu: '58', mm: '19.0' },
    { us: '10', uk: 'T', eu: '61', mm: '19.8' }
  ]

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-6 border-b">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-[#b76e79]" />
            <h3 className="text-xl font-light">Ring Size Guide</h3>
          </div>
          <button onClick={onClose} className="hover:bg-gray-100 p-2 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h4 className="font-medium mb-3">How to Measure</h4>
            <ol className="space-y-2 text-sm text-gray-500 list-decimal pl-4">
              <li>Wrap a strip of paper around your finger</li>
              <li>Mark where the paper overlaps</li>
              <li>Measure the length in millimeters</li>
              <li>Use the chart below to find your size</li>
            </ol>
          </div>

          <div>
            <h4 className="font-medium mb-3">International Conversion Chart</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="p-3 text-left">US Size</th><th className="p-3 text-left">UK Size</th><th className="p-3 text-left">EU Size</th><th className="p-3 text-left">Diameter (mm)</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((size, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="p-3">{size.us}</td><td className="p-3">{size.uk}</td><td className="p-3">{size.eu}</td><td className="p-3">{size.mm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#faf9f8] rounded-xl p-4 text-sm text-gray-500">
            💡 Tip: Measure at the end of the day when your fingers are largest for the most accurate size.
          </div>
        </div>
      </div>
    </div>
  )
}

export default SizeGuideModal