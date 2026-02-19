import React, { useState } from 'react'
import { Group, Panel, Separator } from "react-resizable-panels";
import RightTopSection from './RightTopSection'
import RightPanelTable from './RightPanelTable'
function RightPanel({selectedProduct}) {
   const [generatedRows, setGeneratedRows] = useState([])

  const dummyVariants = [
  // Size-based variants (shirts)
  { quality: "Standard", size: "S" },
  { quality: "Standard", size: "M" },
  { quality: "Standard", size: "L" },
  { quality: "Medium", size: "M" },
  { quality: "Medium", size: "L" },
  { quality: "Medium", size: "XL" },
  
  // Size-less variant (watches)
  { quality: "Regular", size: null }
];
  return (
    <div className="w-full h-full p-3 bg-white rounded-lg shadow">
      <Group orientation="vertical" className="h-full">
        {/* Top Section - Resizable */}
        <Panel defaultSize={260} minSize={20} maxSize={260}>
          <RightTopSection
            selectedProduct={selectedProduct}
            onGenerate={(rows) => setGeneratedRows(rows)}
          />
        </Panel>

        {/* Drag Handle */}
        <Separator className="h-1 bg-gray-100 hover:bg-blue-400 cursor-row-resize" />

        {/* Bottom Section - Table */}
        <Panel>
          <RightPanelTable variants={generatedRows} />
        </Panel>
      </Group>
    </div>
  );
}

export default RightPanel;