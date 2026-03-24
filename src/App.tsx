import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Info, 
  Settings2, 
  Maximize2, 
  RotateCcw, 
  Lightbulb, 
  BookOpen,
  ChevronRight,
  ChevronLeft,
  Target,
  Eye,
  ArrowRight,
  RotateCw
} from 'lucide-react';

// --- Translations ---

const translations = {
  en: {
    opticLab: "OpticLab",
    physicsCurriculum: "Physics S3 Curriculum",
    heroDesc: "Master the principles of light refraction and vision correction through interactive visualization.",
    lensExplorer: "Lens Explorer",
    visionLab: "Vision Lab",
    emergentLight: "Emergent Light",
    myopia: "Myopia",
    hyperopia: "Hyperopia",
    reset: "Reset Simulation",
    object: "OBJECT",
    image: "IMAGE",
    virtual: "Virtual",
    real: "Real",
    focalLengthLabel: "Focal Length (f)",
    objectDistanceLabel: "Object Distance (u)",
    objectHeightLabel: "Object Height (h)",
    magnificationLabel: "Magnification (m)",
    interactiveRayDiagram: "Interactive Ray Diagram",
    dragSliders: "Drag sliders to explore lens behavior",
    virtualUprightMagnified: "Virtual, Upright, Magnified",
    realInvertedMagnified: "Real, Inverted, Magnified",
    realInvertedDiminished: "Real, Inverted, Diminished",
    emergentLightLab: "Emergent Light Lab",
    traceSingleRay: "Trace a single ray",
    adjustIndividualRays: "Select and adjust individual rays",
    singleRay: "Single Ray",
    multiRay: "Multi-Ray",
    convex: "Convex",
    concave: "Concave",
    incidentHeight: "Incident Height",
    incidentAngle: "Incident Angle",
    rayManagement: "Ray Management",
    addRay: "Add Ray",
    remove: "Remove",
    rayAngle: "Ray #{{index}} Angle",
    intersectionImage: "Intersection (Image)",
    raysActive: "Rays Active",
    raySelected: "Ray #{{index}} Selected",
    myopiaCorrectionLab: "Myopia Correction Lab",
    hyperopiaCorrectionLab: "Hyperopia Correction Lab",
    findConcavePower: "Find the right concave lens power",
    findConvexPower: "Find the right convex lens power",
    removeLens: "Remove Lens",
    addCorrectiveLens: "Add Corrective Lens",
    retina: "RETINA",
    perfectFocus: "PERFECT FOCUS",
    focusedInFront: "FOCUSED IN FRONT",
    focusedBehind: "FOCUSED BEHIND",
    condition: "Condition",
    correctedVision: "Corrected Vision",
    myopiaShortSighted: "Myopia (Short-sighted)",
    hyperopiaLongSighted: "Hyperopia (Long-sighted)",
    greatJob: "Great job! You found the correct lens power to focus light exactly on the retina.",
    adjustSlider: "The lens power is not quite right yet. Adjust the slider to move the focus point to the retina.",
    myopiaCause: "The eye is too long or the lens is too powerful, causing light to focus before it reaches the retina.",
    hyperopiaCause: "The eye is too short or the lens is too weak, causing light to focus behind the retina.",
    visionQuality: "Vision Quality",
    twentyTwenty: "20/20",
    improving: "Improving",
    blurry: "Blurry",
    lensPower: "Lens Power (Dioptres)",
    weak: "Weak",
    strong: "Strong",
    theConvexLens: "The Convex Lens",
    convexLensDesc: "A convex lens is thicker in the middle than at the edges. It is also known as a converging lens because it bends light rays inward.",
    focalPointTitle: "Focal Point (F)",
    focalPointDesc: "The point where parallel rays meet after passing through the lens.",
    opticalCenterTitle: "Optical Center (O)",
    opticalCenterDesc: "The exact center of the lens. Rays passing through here do not bend.",
    rayRules: "Ray Rules",
    rayRulesDesc: "To find where an image forms, we use 3 standard rays:",
    rayRule1: "Ray parallel to the axis passes through the focal point (F).",
    rayRule2: "Ray passing through the optical center (O) goes straight.",
    rayRule3: "Ray passing through the first focal point (F1) emerges parallel.",
    imageTypes: "Image Types",
    realImageTitle: "Real Image",
    realImageDesc: "Formed on the opposite side. Can be projected onto a screen. Always inverted.",
    virtualImageTitle: "Virtual Image",
    virtualImageDesc: "Formed on the same side. Cannot be projected. Always upright and magnified (Magnifying Glass!).",
    whatIsMyopia: "What is Myopia?",
    myopiaDesc: "Myopia (short-sightedness) is a condition where you can see near objects clearly, but far objects are blurry.",
    theCause: "The Cause",
    myopiaCauseDetail: "The eyeball is too long or the lens is too powerful. Light focuses in front of the retina.",
    theCorrection: "The Correction",
    myopiaCorrectionDesc: "To fix myopia, we use a concave (diverging) lens.",
    myopiaStep1: "The concave lens diverges the rays before they enter the eye.",
    myopiaStep2: "This allows the rays to focus further back, exactly on the retina.",
    whatIsHyperopia: "What is Hyperopia?",
    hyperopiaDesc: "Hyperopia (long-sightedness) is a condition where you can see far objects clearly, but near objects are blurry.",
    hyperopiaCauseDetail: "The eyeball is too short or the lens is too weak. Light focuses behind the retina.",
    hyperopiaCorrectionDesc: "To fix hyperopia, we use a convex (converging) lens.",
    hyperopiaStep1: "The convex lens starts converging the rays before they enter the eye.",
    hyperopiaStep2: "This helps the weak eye lens focus the rays further forward, exactly on the retina.",
    emergentRays: "Emergent Rays",
    emergentRaysDesc: "An emergent ray is the light ray that exits a lens after being refracted. Its direction depends on the lens type and where the incident ray hit.",
    refractionRule: "Refraction Rule",
    refractionRuleDesc: "Light bends toward the thicker part of the lens. For convex, it bends toward the axis; for concave, it bends away.",
    angleOfDeviation: "Angle of Deviation",
    deviationDesc: "The amount a ray bends is determined by:",
    distFromAxis: "Distance from Axis",
    distFromAxisDesc: "Further from center = more bending.",
    focalLengthStrong: "Shorter focal length = stronger lens = more bending.",
    thinLensFormula: "The Thin Lens Formula",
    visionCorrectionRule: "Vision Correction Rule",
    signConvention: "(Sign Convention Applied)",
    fixesFocusFront: "Fixes focus in front of retina",
    fixesFocusBehind: "Fixes focus behind retina",
    convexLensesTip: "Used to correct hyperopia. They converge rays before they enter the eye.",
    concaveLensesTip: "Used to correct myopia. They diverge rays before they enter the eye.",
    retinaTip: "The light-sensitive layer at the back of the eye where images must be focused.",
    learnMore: "Learn more",
    lensType: "Lens Type:",
    incidentAngleLabel: "Incident Angle:",
    imageDistLabel: "Image Distance (v):",
    focalLengthStat: "Focal Length",
    objectDistStat: "Object Distance",
    objectHeightStat: "Object Height",
  },
  zh: {
    opticLab: "光学实验室",
    physicsCurriculum: "物理 S3 课程",
    heroDesc: "通过交互式可视化掌握光折射和视力矫正的原理。",
    lensExplorer: "透镜探索器",
    visionLab: "视力实验室",
    emergentLight: "出射光线",
    myopia: "近视",
    hyperopia: "远视",
    reset: "重置模拟",
    object: "物体",
    image: "像",
    virtual: "虚像",
    real: "实像",
    focalLengthLabel: "焦距 (f)",
    objectDistanceLabel: "物距 (u)",
    objectHeightLabel: "物高 (h)",
    magnificationLabel: "放大倍数 (m)",
    interactiveRayDiagram: "交互式光路图",
    dragSliders: "拖动滑块探索透镜特性",
    virtualUprightMagnified: "虚像，正立，放大",
    realInvertedMagnified: "实像，倒立，放大",
    realInvertedDiminished: "实像，倒立，缩小",
    emergentLightLab: "出射光线实验室",
    traceSingleRay: "追踪单条光线",
    adjustIndividualRays: "选择并调整单条光线",
    singleRay: "单条光线",
    multiRay: "多条光线",
    convex: "凸透镜",
    concave: "凹透镜",
    incidentHeight: "入射高度",
    incidentAngle: "入射角度",
    rayManagement: "光线管理",
    addRay: "添加光线",
    remove: "移除",
    rayAngle: "光线 #{{index}} 角度",
    intersectionImage: "交点 (像)",
    raysActive: "活动光线",
    raySelected: "已选择光线 #{{index}}",
    myopiaCorrectionLab: "近视矫正实验室",
    hyperopiaCorrectionLab: "远视矫正实验室",
    findConcavePower: "寻找合适的凹透镜度数",
    findConvexPower: "寻找合适的凸透镜度数",
    removeLens: "移除透镜",
    addCorrectiveLens: "添加矫正透镜",
    retina: "视网膜",
    perfectFocus: "完美聚焦",
    focusedInFront: "聚焦在视网膜前",
    focusedBehind: "聚焦在视网膜后",
    condition: "状况",
    correctedVision: "矫正视力",
    myopiaShortSighted: "近视 (短视)",
    hyperopiaLongSighted: "远视 (长视)",
    greatJob: "干得好！你找到了正确的透镜度数，使光线精确聚焦在视网膜上。",
    adjustSlider: "透镜度数还不完全正确。调整滑块将焦点移动到视网膜上。",
    myopiaCause: "眼球过长或透镜太强，导致光线在到达视网膜之前聚焦。",
    hyperopiaCause: "眼球过短或透镜太弱，导致光线在视网膜后聚焦。",
    visionQuality: "视力质量",
    twentyTwenty: "1.0 (20/20)",
    improving: "改善中",
    blurry: "模糊",
    lensPower: "透镜度数 (屈光度)",
    weak: "弱",
    strong: "强",
    theConvexLens: "凸透镜",
    convexLensDesc: "凸透镜中间比边缘厚。它也被称为会聚透镜，因为它使光线向内弯曲。",
    focalPointTitle: "焦点 (F)",
    focalPointDesc: "平行光线穿过透镜后会聚的点。",
    opticalCenterTitle: "光心 (O)",
    opticalCenterDesc: "透镜的正中心。穿过这里的射线不会弯曲。",
    rayRules: "光路规则",
    rayRulesDesc: "为了找到像形成的位置，我们使用 3 条标准光线：",
    rayRule1: "平行于主轴的光线穿过焦点 (F)。",
    rayRule2: "穿过光心 (O) 的光线沿直线传播。",
    rayRule3: "穿过第一焦点 (F1) 的光线出射后平行于主轴。",
    imageTypes: "像的类型",
    realImageTitle: "实像",
    realImageDesc: "在另一侧形成。可以投影到屏幕上。总是倒立的。",
    virtualImageTitle: "虚像",
    virtualImageDesc: "在同侧形成。不能投影。总是正立且放大的（放大镜！）。",
    whatIsMyopia: "什么是近视？",
    myopiaDesc: "近视是一种你可以看清近处物体，但远处物体模糊的状况。",
    theCause: "原因",
    myopiaCauseDetail: "眼球过长或透镜太强。光线聚焦在视网膜前方。",
    theCorrection: "矫正",
    myopiaCorrectionDesc: "为了矫正近视，我们使用凹（发散）透镜。",
    myopiaStep1: "凹透镜在光线进入眼睛之前使其发散。",
    myopiaStep2: "这使得光线能够聚焦在更后方，精确地落在视网膜上。",
    whatIsHyperopia: "什么是远视？",
    hyperopiaDesc: "远视是一种你可以看清远处物体，但近处物体模糊的状况。",
    hyperopiaCauseDetail: "眼球过短或透镜太弱。光线聚焦在视网膜后方。",
    hyperopiaCorrectionDesc: "为了矫正远视，我们使用凸（会聚）透镜。",
    hyperopiaStep1: "凸透镜在光线进入眼睛之前开始使其会聚。",
    hyperopiaStep2: "这有助于较弱的眼球透镜将光线聚焦在更前方，精确地落在视网膜上。",
    emergentRays: "出射光线",
    emergentRaysDesc: "出射光线是折射后离开透镜的光线。其方向取决于透镜类型和入射光线击中的位置。",
    refractionRule: "折射规则",
    refractionRuleDesc: "光线向透镜较厚的部分弯曲。对于凸透镜，它向主轴弯曲；对于凹透镜，它向远离主轴的方向弯曲。",
    angleOfDeviation: "偏向角",
    deviationDesc: "光线弯曲的量由以下因素决定：",
    distFromAxis: "离轴距离",
    distFromAxisDesc: "离中心越远 = 弯曲越多。",
    focalLengthStrong: "焦距越短 = 透镜越强 = 弯曲越多。",
    thinLensFormula: "薄透镜公式",
    visionCorrectionRule: "视力矫正规则",
    signConvention: "(应用符号法则)",
    fixesFocusFront: "修正视网膜前的焦点",
    fixesFocusBehind: "修正视网膜后的焦点",
    convexLensesTip: "用于矫正远视。它们在光线进入眼睛之前使其会聚。",
    concaveLensesTip: "用于矫正近视。它们在光线进入眼睛之前使其发散。",
    retinaTip: "眼睛后部的感光层，图像必须聚焦在这里。",
    learnMore: "了解更多",
    lensType: "透镜类型：",
    incidentAngleLabel: "入射角度：",
    imageDistLabel: "像距 (v)：",
    focalLengthStat: "焦距",
    objectDistStat: "物距",
    objectHeightStat: "物高",
  }
};

type Language = 'en' | 'zh';

const LanguageContext = React.createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof translations['en'], params?: Record<string, any>) => string;
}>({
  lang: 'en',
  setLang: () => {},
  t: (key) => key as string,
});

// --- Types ---

interface Point {
  x: number;
  y: number;
}

interface LensState {
  focalLength: number;
  objectDistance: number;
  objectHeight: number;
}

// --- Components ---

const Simulation = () => {
  const { t } = React.useContext(LanguageContext);
  const [state, setState] = useState<LensState>({
    focalLength: 100,
    objectDistance: 250,
    objectHeight: 60,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragTarget, setDragTarget] = useState<'object' | 'focus' | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const centerX = dimensions.width / 2;
  const centerY = dimensions.height / 2;
  const scale = 1; // Pixels per unit

  // Physics calculations
  const f = state.focalLength;
  const u = -state.objectDistance; // u is negative in standard sign convention
  const v = (f * u) / (f + u);
  const magnification = v / u;
  const imageHeight = state.objectHeight * magnification;

  const objectPos = { x: centerX + u, y: centerY - state.objectHeight };
  const imagePos = { x: centerX + v, y: centerY - imageHeight };

  const isVirtual = v < 0;

  const handleMouseDown = (e: React.MouseEvent, target: 'object' | 'focus') => {
    e.stopPropagation();
    setDragTarget(target);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragTarget || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (dragTarget === 'object') {
      let newDist = centerX - mouseX;
      let newHeight = centerY - mouseY;

      newDist = Math.round(Math.max(10, Math.min(500, newDist)) * 10) / 10;
      newHeight = Math.round(Math.max(10, Math.min(1000, newHeight)) * 10) / 10;

      setState(s => ({ ...s, objectDistance: newDist, objectHeight: newHeight }));
    } else if (dragTarget === 'focus') {
      let newF = Math.abs(centerX - mouseX);
      newF = Math.round(Math.max(50, Math.min(200, newF)) * 10) / 10;
      setState(s => ({ ...s, focalLength: newF }));
    }
  };

  const handleMouseUp = () => {
    setDragTarget(null);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-bottom border-zinc-100 flex items-center justify-between bg-zinc-50/50">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            <Target size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-900">{t('interactiveRayDiagram')}</h3>
            <p className="text-xs text-zinc-500">{t('dragSliders')}</p>
          </div>
        </div>
        <button 
          onClick={() => setState({ focalLength: 100, objectDistance: 250, objectHeight: 60 })}
          className="p-2 hover:bg-zinc-200 rounded-full transition-colors text-zinc-500"
          title={t('reset')}
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Simulation Area */}
      <div ref={containerRef} className="relative flex-1 bg-zinc-50 overflow-hidden cursor-crosshair">
        <svg 
          ref={svgRef}
          width="100%" 
          height="100%" 
          className="select-none"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Grid Lines */}
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Optical Axis */}
          <line 
            x1="0" y1={centerY} x2={dimensions.width} y2={centerY} 
            stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" 
          />

          {/* Focal Points */}
          <g 
            className={`cursor-pointer group ${dragTarget === 'focus' ? 'cursor-grabbing' : 'cursor-grab'}`}
            onMouseDown={(e) => handleMouseDown(e, 'focus')}
          >
            {/* Invisible hit areas for easier dragging */}
            <rect x={centerX - f - 15} y={centerY - 15} width="30" height="30" fill="transparent" />
            <rect x={centerX + f - 15} y={centerY - 15} width="30" height="30" fill="transparent" />
            
            <circle cx={centerX - f} cy={centerY} r="4" fill="#3b82f6" />
            <text x={centerX - f} y={centerY + 20} textAnchor="middle" className="text-[10px] fill-blue-500 font-bold">F</text>
            
            <circle cx={centerX + f} cy={centerY} r="4" fill="#3b82f6" />
            <text x={centerX + f} y={centerY + 20} textAnchor="middle" className="text-[10px] fill-blue-500 font-bold">F</text>
          </g>

          {/* 2F Points */}
          <circle cx={centerX - 2*f} cy={centerY} r="3" fill="#94a3b8" />
          <text x={centerX - 2*f} y={centerY + 20} textAnchor="middle" className="text-[10px] fill-zinc-400 font-bold">2F</text>
          
          <circle cx={centerX + 2*f} cy={centerY} r="3" fill="#94a3b8" />
          <text x={centerX + 2*f} y={centerY + 20} textAnchor="middle" className="text-[10px] fill-zinc-400 font-bold">2F</text>

          {/* Eye Visualization (Opposite to object) */}
          <g transform={`translate(${dimensions.width - 40}, ${centerY})`}>
            <path d="M -15 0 Q 0 -10 15 0 Q 0 10 -15 0" fill="white" stroke="#18181b" strokeWidth="1" />
            <circle cx="0" cy="0" r="5" fill="#3b82f6" />
            <circle cx="0" cy="0" r="2" fill="black" />
            {/* Eyelashes/Detail */}
            <line x1="-12" y1="-5" x2="-14" y2="-8" stroke="#18181b" strokeWidth="0.5" />
            <line x1="0" y1="-10" x2="0" y2="-13" stroke="#18181b" strokeWidth="0.5" />
            <line x1="12" y1="-5" x2="14" y2="-8" stroke="#18181b" strokeWidth="0.5" />
          </g>

          {/* Lens Visualization */}
          <path 
            d={`M ${centerX} ${centerY - 150} Q ${centerX + 20} ${centerY} ${centerX} ${centerY + 150} Q ${centerX - 20} ${centerY} ${centerX} ${centerY - 150}`}
            fill="rgba(59, 130, 246, 0.1)"
            stroke="#3b82f6"
            strokeWidth="2"
          />
          <line x1={centerX} y1={centerY - 160} x2={centerX} y2={centerY + 160} stroke="#3b82f6" strokeWidth="1" opacity="0.3" />

          {/* Rays */}
          {/* Ray 1: Parallel to axis, through F2 */}
          <g className="rays">
            <line x1={objectPos.x} y1={objectPos.y} x2={centerX} y2={objectPos.y} stroke="#ef4444" strokeWidth="1.5" />
            <line 
              x1={centerX} y1={objectPos.y} 
              x2={dimensions.width} 
              y2={objectPos.y + (centerY - objectPos.y) * (dimensions.width - centerX) / f} 
              stroke="#ef4444" strokeWidth="1.5" 
            />
            {isVirtual && (
              <line 
                x1={centerX} y1={objectPos.y} 
                x2={imagePos.x} y2={imagePos.y} 
                stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 4" 
              />
            )}
          </g>

          {/* Ray 2: Through Optical Center */}
          <g className="rays">
            <line 
              x1={objectPos.x} y1={objectPos.y} 
              x2={dimensions.width} 
              y2={centerY + (centerY - objectPos.y) * (dimensions.width - centerX) / (-u)} 
              stroke="#10b981" strokeWidth="1.5" 
            />
            {isVirtual && (
              <line 
                x1={centerX} y1={centerY} 
                x2={imagePos.x} y2={imagePos.y} 
                stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" 
              />
            )}
          </g>

          {/* Ray 3: Through F1, Parallel to axis */}
          {!isVirtual && (
            <g className="rays">
              <line x1={objectPos.x} y1={objectPos.y} x2={centerX} y2={centerY - (centerY - objectPos.y) * f / (u + f)} stroke="#f59e0b" strokeWidth="1.5" />
              <line x1={centerX} y1={centerY - (centerY - objectPos.y) * f / (u + f)} x2={dimensions.width} y2={centerY - (centerY - objectPos.y) * f / (u + f)} stroke="#f59e0b" strokeWidth="1.5" />
            </g>
          )}

          {/* Object */}
          <g 
            className={`cursor-pointer group ${dragTarget === 'object' ? 'cursor-grabbing' : 'cursor-grab'}`}
            onMouseDown={(e) => handleMouseDown(e, 'object')}
          >
            {/* Invisible hit area for easier dragging */}
            <rect 
              x={objectPos.x - 20} 
              y={objectPos.y - 20} 
              width="40" 
              height={Math.abs(centerY - objectPos.y) + 40} 
              fill="transparent" 
            />
            <line x1={objectPos.x} y1={centerY} x2={objectPos.x} y2={objectPos.y} stroke="#18181b" strokeWidth="4" strokeLinecap="round" />
            <path d={`M ${objectPos.x - 8} ${objectPos.y + 10} L ${objectPos.x} ${objectPos.y} L ${objectPos.x + 8} ${objectPos.y + 10}`} fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
            <text x={objectPos.x} y={centerY + 15} textAnchor="middle" className="text-[10px] font-bold fill-zinc-800">{t('object')}</text>
          </g>

          {/* Image */}
          {Math.abs(v) < 2000 && (
            <g className="image-group">
              <line 
                x1={imagePos.x} y1={centerY} x2={imagePos.x} y2={imagePos.y} 
                stroke={isVirtual ? "#3b82f6" : "#18181b"} 
                strokeWidth="3" 
                strokeDasharray={isVirtual ? "4 4" : "0"}
                strokeLinecap="round" 
                opacity="0.8"
              />
              <path 
                d={imageHeight > 0 
                  ? `M ${imagePos.x - 6} ${imagePos.y + 8} L ${imagePos.x} ${imagePos.y} L ${imagePos.x + 6} ${imagePos.y + 8}`
                  : `M ${imagePos.x - 6} ${imagePos.y - 8} L ${imagePos.x} ${imagePos.y} L ${imagePos.x + 6} ${imagePos.y - 8}`
                } 
                fill="none" 
                stroke={isVirtual ? "#3b82f6" : "#18181b"} 
                strokeWidth="2" 
                strokeLinecap="round" 
                opacity="0.8"
              />
              <text x={imagePos.x} y={centerY + (imageHeight > 0 ? -15 : 25)} textAnchor="middle" className={`text-[10px] font-bold ${isVirtual ? 'fill-blue-500' : 'fill-zinc-800'}`}>
                {t('image')} ({isVirtual ? t('virtual') : t('real')})
              </text>
            </g>
          )}
        </svg>

        {/* Floating Stats */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 pointer-events-none">
          <div className="bg-white/90 backdrop-blur-sm border border-zinc-200 p-3 rounded-xl shadow-sm text-xs space-y-1">
            <div className="flex justify-between gap-4">
              <span className="text-zinc-500">{t('objectDistStat')} (u):</span>
              <span className="font-mono font-bold">{state.objectDistance.toFixed(1)} cm</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-zinc-500">{t('imageDistLabel')} (v):</span>
              <span className="font-mono font-bold text-blue-600">{v.toFixed(1)} cm</span>
            </div>
            <div className="flex justify-between gap-4 border-t border-zinc-100 pt-1 mt-1">
              <span className="text-zinc-500">{t('magnificationLabel')} (m):</span>
              <span className="font-mono font-bold text-emerald-600">{magnification.toFixed(2)}x</span>
            </div>
          </div>
          
          <div className="bg-white/90 backdrop-blur-sm border border-zinc-200 p-3 rounded-xl shadow-sm text-[10px] uppercase tracking-wider font-bold text-zinc-400">
            {isVirtual ? t('virtualUprightMagnified') : (Math.abs(magnification) > 1 ? t('realInvertedMagnified') : t('realInvertedDiminished'))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="p-6 border-t border-zinc-100 grid grid-cols-1 md:grid-cols-3 gap-8 bg-zinc-50/30">
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-tight">{t('focalLengthLabel')}</label>
            <span className="text-sm font-mono font-bold text-blue-600">{state.focalLength.toFixed(1)}cm</span>
          </div>
          <input 
            type="range" min="50" max="200" step="0.1"
            value={state.focalLength}
            onChange={(e) => setState(s => ({ ...s, focalLength: parseFloat(e.target.value) }))}
            className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-tight">{t('objectDistanceLabel')}</label>
            <span className="text-sm font-mono font-bold text-blue-600">{state.objectDistance.toFixed(1)}cm</span>
          </div>
          <input 
            type="range" min="10" max="500" step="0.1"
            value={state.objectDistance}
            onChange={(e) => setState(s => ({ ...s, objectDistance: parseFloat(e.target.value) }))}
            className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-tight">{t('objectHeightLabel')}</label>
            <span className="text-sm font-mono font-bold text-blue-600">{state.objectHeight.toFixed(1)}cm</span>
          </div>
          <input 
            type="range" min="10" max="1000" step="0.1"
            value={state.objectHeight}
            onChange={(e) => setState(s => ({ ...s, objectHeight: parseFloat(e.target.value) }))}
            className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>
      </div>
    </div>
  );
};

const EmergentLightSimulation = () => {
  const { t } = React.useContext(LanguageContext);
  const [lensType, setLensType] = useState<'convex' | 'concave'>('convex');
  const [focalLength, setFocalLength] = useState(100);
  const [rayMode, setRayMode] = useState<'single' | 'multi'>('single');
  
  // Single Ray State
  const [incidentY, setIncidentY] = useState(40);
  const [incidentAngle, setIncidentAngle] = useState(0);
  
  // Multi Ray State
  const [objectDistance, setObjectDistance] = useState(250);
  const [objectHeight, setObjectHeight] = useState(60);
  const [customRays, setCustomRays] = useState<number[]>([-15, -5, 5, 15]);
  const [selectedRayIndex, setSelectedRayIndex] = useState<number | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragTarget, setDragTarget] = useState<'object' | 'focus' | 'rayHeight' | 'rayAngle' | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const centerX = dimensions.width / 2;
  const centerY = dimensions.height / 2;
  const f = lensType === 'convex' ? focalLength : -focalLength;

  // Helper to calculate emergent ray parameters
  const getEmergentRay = (startY: number, startX: number, angleDeg: number) => {
    const angleRad = (angleDeg * Math.PI) / 180;
    const yAtLens = startY - Math.tan(angleRad) * (centerX - startX);
    const h = centerY - yAtLens;
    const slopeIn = Math.tan(angleRad);
    const slopeOut = slopeIn - h / f;
    const endX = dimensions.width;
    const endY = yAtLens - slopeOut * (endX - centerX);
    const thetaOut = Math.atan(slopeOut);
    return { yAtLens, thetaOut, endX, endY };
  };

  // Image calculation for Multi-Ray mode
  const u = -objectDistance;
  const v = (f * u) / (f + u);
  const magnification = v / u;
  const imageHeight = objectHeight * magnification;
  const imageX = centerX + v;
  const imageY = centerY - imageHeight;

  const ParallelSymbol = ({ x, y, angle = 0, color = "#94a3b8" }: { x: number, y: number, angle?: number, color?: string }) => (
    <g transform={`translate(${x}, ${y}) rotate(${angle})`}>
      <path d="M -3 -4 L 1 0 L -3 4 M 2 -4 L 6 0 L 2 4" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );

  const isParallel = (angleDeg: number) => Math.abs(angleDeg) < 0.1;

  const handleMouseDown = (e: React.MouseEvent, target: 'object' | 'focus' | 'rayHeight' | 'rayAngle') => {
    e.stopPropagation();
    setDragTarget(target);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragTarget || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (dragTarget === 'object') {
      let newDist = centerX - mouseX;
      let newHeight = centerY - mouseY;

      newDist = Math.round(Math.max(50, Math.min(400, newDist)) * 10) / 10;
      newHeight = Math.round(Math.max(10, Math.min(1000, newHeight)) * 10) / 10;

      setObjectDistance(newDist);
      setObjectHeight(newHeight);
    } else if (dragTarget === 'focus') {
      let newF = Math.abs(centerX - mouseX);
      newF = Math.round(Math.max(50, Math.min(200, newF)) * 10) / 10;
      setFocalLength(newF);
    } else if (dragTarget === 'rayHeight') {
      const angleRad = -incidentAngle * Math.PI / 180;
      let newHeight = centerY - mouseY + Math.tan(angleRad) * mouseX;
      newHeight = Math.round(Math.max(-1000, Math.min(1000, newHeight)) * 10) / 10;
      setIncidentY(newHeight);
    } else if (dragTarget === 'rayAngle') {
      const dx = mouseX - 0; // Origin is at x=0
      const dy = mouseY - (centerY - incidentY);
      let angle = Math.atan2(dy, dx) * (180 / Math.PI);
      // Limit angle to reasonable range for simulation
      angle = Math.round(Math.max(-45, Math.min(45, angle)) * 10) / 10;
      setIncidentAngle(-angle); // Negate because y goes down in SVG
    }
  };

  const handleMouseUp = () => {
    setDragTarget(null);
  };

  const addRay = () => {
    setCustomRays([...customRays, 0]);
    setSelectedRayIndex(customRays.length);
  };

  const removeRay = () => {
    if (selectedRayIndex !== null) {
      const newRays = customRays.filter((_, i) => i !== selectedRayIndex);
      setCustomRays(newRays);
      setSelectedRayIndex(null);
    }
  };

  const updateSelectedRayAngle = (angle: number) => {
    if (selectedRayIndex !== null) {
      const newRays = [...customRays];
      newRays[selectedRayIndex] = angle;
      setCustomRays(newRays);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
            <Maximize2 size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-900">{t('emergentLightLab')}</h3>
            <p className="text-xs text-zinc-500">
              {rayMode === 'single' ? t('traceSingleRay') : t('adjustIndividualRays')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-zinc-100 p-1 rounded-lg">
            <button 
              onClick={() => setRayMode('single')}
              className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${rayMode === 'single' ? 'bg-white text-purple-600 shadow-sm' : 'text-zinc-400'}`}
            >
              {t('singleRay')}
            </button>
            <button 
              onClick={() => setRayMode('multi')}
              className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${rayMode === 'multi' ? 'bg-white text-purple-600 shadow-sm' : 'text-zinc-400'}`}
            >
              {t('multiRay')}
            </button>
          </div>
          <div className="flex items-center gap-2 bg-zinc-100 p-1 rounded-lg">
            <button 
              onClick={() => setLensType('convex')}
              className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${lensType === 'convex' ? 'bg-white text-blue-600 shadow-sm' : 'text-zinc-400'}`}
            >
              {t('convex')}
            </button>
            <button 
              onClick={() => setLensType('concave')}
              className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${lensType === 'concave' ? 'bg-white text-blue-600 shadow-sm' : 'text-zinc-400'}`}
            >
              {t('concave')}
            </button>
          </div>
        </div>
      </div>

      <div ref={containerRef} className="relative flex-1 bg-zinc-50 overflow-hidden">
        <svg 
          ref={svgRef}
          width="100%" 
          height="100%" 
          onClick={() => setSelectedRayIndex(null)}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <defs>
            <pattern id="grid-emergent" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
            </pattern>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#fbbf24" />
            </marker>
            <marker id="arrowhead-emergent" markerWidth="10" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
            </marker>
            <marker id="arrowhead-selected" markerWidth="10" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#8b5cf6" />
            </marker>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-emergent)" />

          {/* Optical Axis */}
          <line x1="0" y1={centerY} x2={dimensions.width} y2={centerY} stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" />
          
          {/* Parallel Symbol on Axis if any ray is parallel */}
          {((rayMode === 'single' && (isParallel(incidentAngle) || isParallel(getEmergentRay(centerY - incidentY, 0, incidentAngle).thetaOut * 180 / Math.PI))) || 
            (rayMode === 'multi' && customRays.some((angle, i) => {
              const { thetaOut } = getEmergentRay(centerY - objectHeight, centerX - objectDistance, angle);
              return isParallel(angle) || isParallel(thetaOut * 180 / Math.PI);
            }))) && (
            <ParallelSymbol x={centerX - 100} y={centerY} color="#94a3b8" />
          )}

          {/* Focal Points */}
          <g 
            className={`cursor-pointer group ${dragTarget === 'focus' ? 'cursor-grabbing' : 'cursor-grab'}`}
            onMouseDown={(e) => handleMouseDown(e, 'focus')}
          >
            {/* Invisible hit areas for easier dragging */}
            <rect x={centerX - focalLength - 15} y={centerY - 15} width="30" height="30" fill="transparent" />
            <rect x={centerX + focalLength - 15} y={centerY - 15} width="30" height="30" fill="transparent" />
            
            <circle cx={centerX - focalLength} cy={centerY} r="3" fill="#3b82f6" opacity="0.5" />
            <text x={centerX - focalLength} y={centerY + 20} textAnchor="middle" className="text-[10px] fill-blue-500 font-bold opacity-70">F</text>
            
            <circle cx={centerX + focalLength} cy={centerY} r="3" fill="#3b82f6" opacity="0.5" />
            <text x={centerX + focalLength} y={centerY + 20} textAnchor="middle" className="text-[10px] fill-blue-500 font-bold opacity-70">F</text>
          </g>

          {/* 2F Points */}
          <circle cx={centerX - 2 * focalLength} cy={centerY} r="3" fill="#94a3b8" opacity="0.5" />
          <text x={centerX - 2 * focalLength} y={centerY + 20} textAnchor="middle" className="text-[10px] fill-zinc-400 font-bold opacity-70">2F</text>
          
          <circle cx={centerX + 2 * focalLength} cy={centerY} r="3" fill="#94a3b8" opacity="0.5" />
          <text x={centerX + 2 * focalLength} y={centerY + 20} textAnchor="middle" className="text-[10px] fill-zinc-400 font-bold opacity-70">2F</text>

          {/* Eye Visualization (Opposite to object) */}
          <g transform={`translate(${dimensions.width - 40}, ${centerY})`}>
            <path d="M -15 0 Q 0 -10 15 0 Q 0 10 -15 0" fill="white" stroke="#18181b" strokeWidth="1" />
            <circle cx="0" cy="0" r="5" fill="#3b82f6" />
            <circle cx="0" cy="0" r="2" fill="black" />
            <line x1="-12" y1="-5" x2="-14" y2="-8" stroke="#18181b" strokeWidth="0.5" />
            <line x1="0" y1="-10" x2="0" y2="-13" stroke="#18181b" strokeWidth="0.5" />
            <line x1="12" y1="-5" x2="14" y2="-8" stroke="#18181b" strokeWidth="0.5" />
          </g>

          {/* Lens Visualization */}
          {lensType === 'convex' ? (
            <path 
              d={`M ${centerX} ${centerY - 120} Q ${centerX + 15} ${centerY} ${centerX} ${centerY + 120} Q ${centerX - 15} ${centerY} ${centerX} ${centerY - 120}`}
              fill="rgba(59, 130, 246, 0.1)" stroke="#3b82f6" strokeWidth="2"
            />
          ) : (
            <path 
              d={`M ${centerX - 15} ${centerY - 120} Q ${centerX} ${centerY} ${centerX - 15} ${centerY + 120} L ${centerX + 15} ${centerY + 120} Q ${centerX} ${centerY} ${centerX + 15} ${centerY - 120} Z`}
              fill="rgba(59, 130, 246, 0.1)" stroke="#3b82f6" strokeWidth="2"
            />
          )}

          {/* Rays Rendering */}
          {rayMode === 'single' ? (
            <g>
              {(() => {
                const { yAtLens, thetaOut, endX, endY } = getEmergentRay(centerY - incidentY, 0, incidentAngle);
                return (
                  <>
                    <g 
                      className={`cursor-pointer group ${dragTarget === 'rayHeight' ? 'cursor-grabbing' : 'cursor-ns-resize'}`}
                      onMouseDown={(e) => handleMouseDown(e, 'rayHeight')}
                    >
                      <line x1="0" y1={centerY - incidentY} x2={centerX} y2={yAtLens} stroke="transparent" strokeWidth="15" />
                      <polyline points={`0,${centerY - incidentY} ${centerX / 2},${(centerY - incidentY + yAtLens) / 2} ${centerX},${yAtLens}`} stroke="#fbbf24" strokeWidth="2.5" fill="none" markerMid="url(#arrowhead)" />
                      <rect x="-20" y={centerY - incidentY - 20} width="40" height="40" fill="transparent" />
                      <circle cx="0" cy={centerY - incidentY} r="6" fill="#fbbf24" stroke="#fff" strokeWidth="2" className="group-hover:fill-amber-500 transition-colors shadow-sm" />
                    </g>
                    {isParallel(incidentAngle) && <ParallelSymbol x={centerX * 0.25} y={centerY - incidentY} angle={incidentAngle} color="#fbbf24" />}
                    
                    <g 
                      className={`cursor-pointer group ${dragTarget === 'rayAngle' ? 'cursor-grabbing' : 'cursor-grab'}`}
                      onMouseDown={(e) => handleMouseDown(e, 'rayAngle')}
                      transform={`translate(${centerX * 0.75}, ${centerY - incidentY + Math.tan(-incidentAngle * Math.PI / 180) * (centerX * 0.75)})`}
                    >
                      <rect x="-15" y="-15" width="30" height="30" fill="transparent" />
                      <circle cx="0" cy="0" r="12" fill="white" stroke="#fbbf24" strokeWidth="2" className="group-hover:stroke-amber-500 transition-colors" />
                      <RotateCw size={14} className="text-amber-500" x="-7" y="-7" />
                    </g>
                    
                    <polyline points={`${centerX},${yAtLens} ${(centerX + endX) / 2},${(yAtLens + endY) / 2} ${endX},${endY}`} stroke="#ef4444" strokeWidth="2.5" fill="none" markerMid="url(#arrowhead-emergent)" />
                    {isParallel((thetaOut * 180) / Math.PI) && <ParallelSymbol x={centerX + (endX - centerX) * 0.75} y={yAtLens + (endY - yAtLens) * 0.75} angle={(thetaOut * 180) / Math.PI} color="#ef4444" />}
                    {/* Virtual Extension (Perceived Path) */}
                    {(() => {
                      const virtualStartX = centerX - 200;
                      const virtualStartY = yAtLens - Math.tan(thetaOut) * (virtualStartX - centerX);
                      return (
                        <line 
                          x1={centerX} y1={yAtLens} 
                          x2={virtualStartX} y2={virtualStartY} 
                          stroke="#ef4444" strokeWidth="1" strokeDasharray="4 4" 
                          opacity="0.4" 
                        />
                      );
                    })()}
                  </>
                );
              })()}
            </g>
          ) : (
            <g>
              {/* Object */}
              <g 
                className={`cursor-pointer group ${dragTarget === 'object' ? 'cursor-grabbing' : 'cursor-grab'}`}
                onMouseDown={(e) => handleMouseDown(e, 'object')}
              >
                {/* Invisible hit area for easier dragging */}
                <rect 
                  x={centerX - objectDistance - 20} 
                  y={centerY - objectHeight - 20} 
                  width="40" 
                  height={Math.abs(objectHeight) + 40} 
                  fill="transparent" 
                />
                <line x1={centerX - objectDistance} y1={centerY} x2={centerX - objectDistance} y2={centerY - objectHeight} stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                <path d={`M ${centerX - objectDistance - 6} ${centerY - objectHeight + 8} L ${centerX - objectDistance} ${centerY - objectHeight} L ${centerX - objectDistance + 6} ${centerY - objectHeight + 8}`} fill="none" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* Rays */}
              {customRays.map((angle, i) => {
                const isSelected = selectedRayIndex === i;
                const { yAtLens, thetaOut, endX, endY } = getEmergentRay(centerY - objectHeight, centerX - objectDistance, angle);
                const thetaOutDeg = (thetaOut * 180) / Math.PI;
                
                return (
                  <g 
                    key={i} 
                    className="cursor-pointer group" 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedRayIndex(i);
                    }}
                  >
                    {/* Hit area for easier selection */}
                    <line x1={centerX - objectDistance} y1={centerY - objectHeight} x2={centerX} y2={yAtLens} stroke="transparent" strokeWidth="10" />
                    <line x1={centerX} y1={yAtLens} x2={endX} y2={endY} stroke="transparent" strokeWidth="10" />
                    
                    <polyline 
                      points={`${centerX - objectDistance},${centerY - objectHeight} ${(centerX - objectDistance + centerX) / 2},${(centerY - objectHeight + yAtLens) / 2} ${centerX},${yAtLens}`}
                      stroke={isSelected ? "#8b5cf6" : "#fbbf24"} 
                      strokeWidth={isSelected ? 3 : 1.5} 
                      fill="none"
                      opacity={isSelected ? 1 : 0.6} 
                      className="transition-all"
                      markerMid={isSelected ? "url(#arrowhead-selected)" : "url(#arrowhead)"}
                    />
                    {isParallel(angle) && (
                      <ParallelSymbol 
                        x={centerX - objectDistance + objectDistance * 0.25} 
                        y={centerY - objectHeight + (yAtLens - (centerY - objectHeight)) * 0.25} 
                        angle={angle} 
                        color={isSelected ? "#8b5cf6" : "#fbbf24"} 
                      />
                    )}

                    <polyline 
                      points={`${centerX},${yAtLens} ${(centerX + endX) / 2},${(yAtLens + endY) / 2} ${endX},${endY}`}
                      stroke={isSelected ? "#8b5cf6" : "#ef4444"} 
                      strokeWidth={isSelected ? 3 : 1.5} 
                      fill="none"
                      opacity={isSelected ? 1 : 0.6} 
                      className="transition-all"
                      markerMid={isSelected ? "url(#arrowhead-selected)" : "url(#arrowhead-emergent)"}
                    />
                    {isParallel(thetaOutDeg) && (
                      <ParallelSymbol 
                        x={centerX + (endX - centerX) * 0.75} 
                        y={yAtLens + (endY - yAtLens) * 0.75} 
                        angle={thetaOutDeg} 
                        color={isSelected ? "#8b5cf6" : "#ef4444"} 
                      />
                    )}
                    {v < 0 && (
                      <line 
                        x1={centerX} y1={yAtLens} x2={imageX} y2={imageY} 
                        stroke={isSelected ? "#8b5cf6" : "#ef4444"} 
                        strokeWidth="1" strokeDasharray="3 3" 
                        opacity={isSelected ? 0.8 : 0.4} 
                      />
                    )}
                  </g>
                );
              })}

              {/* Image Intersection Point */}
              {Math.abs(v) < 2000 && (
                <g>
                  <circle cx={imageX} cy={imageY} r="5" fill="#ef4444" className="animate-pulse" />
                  <line 
                    x1={imageX} y1={centerY} x2={imageX} y2={imageY} 
                    stroke={v < 0 ? "#3b82f6" : "#18181b"} 
                    strokeWidth="2" 
                    strokeDasharray={v < 0 ? "4 4" : "0"}
                    opacity="0.8"
                  />
                  <text x={imageX} y={centerY + (imageHeight > 0 ? -15 : 25)} textAnchor="middle" className="text-[10px] font-bold fill-zinc-800 uppercase tracking-tighter">
                    {t('intersectionImage')}
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        {/* Info Overlay */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border border-zinc-200 p-3 rounded-xl shadow-sm text-[10px] space-y-1">
          {rayMode === 'single' ? (
            <>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">{t('incidentAngle')}:</span>
                <span className="font-mono font-bold">{ incidentAngle.toFixed(1) }°</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">{t('lensType')}</span>
                <span className="font-bold uppercase text-blue-600">{lensType === 'convex' ? t('convex') : t('concave')}</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">{t('raysActive')}:</span>
                <span className="font-mono font-bold">{customRays.length}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">{t('imageDistLabel')}</span>
                <span className="font-mono font-bold text-blue-600">{v.toFixed(1)} cm</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">{t('magnificationLabel')}:</span>
                <span className="font-mono font-bold text-emerald-600">{magnification.toFixed(2)}x</span>
              </div>
              {selectedRayIndex !== null && (
                <div className="pt-1 mt-1 border-t border-zinc-100 text-purple-600 font-bold uppercase">
                  {t('raySelected', { index: selectedRayIndex + 1 })}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="p-6 border-t border-zinc-100 grid grid-cols-1 md:grid-cols-3 gap-6 bg-zinc-50/30">
        {rayMode === 'single' ? (
          <>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-tight">{t('incidentHeight')}</label>
                <span className="text-sm font-mono font-bold text-blue-600">{incidentY.toFixed(1)}px</span>
              </div>
              <input 
                type="range" min="-1000" max="1000" step="0.1"
                value={incidentY}
                onChange={(e) => setIncidentY(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-tight">{t('incidentAngle')}</label>
                <span className="text-sm font-mono font-bold text-blue-600">{incidentAngle.toFixed(1)}°</span>
              </div>
              <input 
                type="range" min="-45" max="45" step="0.1"
                value={incidentAngle}
                onChange={(e) => setIncidentAngle(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </>
        ) : (
          <>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-tight">{t('objectDistanceLabel')}</label>
                <span className="text-sm font-mono font-bold text-blue-600">{objectDistance.toFixed(1)}cm</span>
              </div>
              <input 
                type="range" min="50" max="400" step="0.1"
                value={objectDistance}
                onChange={(e) => setObjectDistance(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-tight">{t('objectHeightLabel')}</label>
                <span className="text-sm font-mono font-bold text-blue-600">{objectHeight.toFixed(1)}px</span>
              </div>
              <input 
                type="range" min="10" max="1000" step="0.1"
                value={objectHeight}
                onChange={(e) => setObjectHeight(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-tight">{t('rayManagement')}</label>
                <div className="flex gap-2">
                  <button 
                    onClick={addRay}
                    className="flex-1 py-1.5 bg-purple-600 text-white text-[10px] font-bold uppercase rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    {t('addRay')}
                  </button>
                  <button 
                    onClick={removeRay}
                    disabled={selectedRayIndex === null}
                    className="flex-1 py-1.5 bg-zinc-200 text-zinc-600 text-[10px] font-bold uppercase rounded-lg hover:bg-zinc-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t('remove')}
                  </button>
                </div>
              </div>
              {selectedRayIndex !== null && (
                <div className="space-y-2 pt-2 border-t border-zinc-200">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-purple-600 uppercase">{t('rayAngle', { index: selectedRayIndex + 1 })}</label>
                    <span className="text-xs font-mono font-bold text-purple-600">{customRays[selectedRayIndex].toFixed(1)}°</span>
                  </div>
                  <input 
                    type="range" min="-45" max="45" step="0.1"
                    value={customRays[selectedRayIndex]}
                    onChange={(e) => updateSelectedRayAngle(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-purple-100 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                </div>
              )}
            </div>
          </>
        )}

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-tight">{t('focalLengthStat')}</label>
            <span className="text-sm font-mono font-bold text-blue-600">{focalLength.toFixed(1)}px</span>
          </div>
          <input 
            type="range" min="50" max="200" step="0.1"
            value={focalLength}
            onChange={(e) => setFocalLength(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>
      </div>
    </div>
  );
};

const VisionSimulation = ({ condition }: { condition: 'myopia' | 'hyperopia' }) => {
  const { t } = React.useContext(LanguageContext);
  const [corrected, setCorrected] = useState(false);
  const [correctionPower, setCorrectionPower] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const centerY = dimensions.height / 2;
  const eyeX = dimensions.width * 0.65;
  const eyeRadius = 80;
  
  // Retina is at eyeX + eyeRadius
  const retinaX = eyeX + eyeRadius - 5;
  
  // Focus point logic
  const focusX_uncorrected = condition === 'myopia' ? eyeX + eyeRadius - 35 : eyeX + eyeRadius + 25;
  
  let focusX;
  if (corrected) {
    // Map 0-100 power to a focus shift
    // For myopia, we need to shift focus forward (increase x)
    // For hyperopia, we need to shift focus backward (decrease x)
    const shift = (correctionPower / 100) * 60; // Max shift of 60 units
    focusX = condition === 'myopia' ? focusX_uncorrected + shift : focusX_uncorrected - shift;
  } else {
    focusX = focusX_uncorrected;
  }

  const isPerfect = Math.abs(focusX - retinaX) < 2;

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${condition === 'myopia' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
            <Eye size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-900">{condition === 'myopia' ? t('myopia') : t('hyperopia')} {t('visionLab')}</h3>
            <p className="text-xs text-zinc-500">
              {condition === 'myopia' ? t('findConcavePower') : t('findConvexPower')}
            </p>
          </div>
        </div>
        <button 
          onClick={() => setCorrected(!corrected)}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
            corrected 
              ? 'bg-zinc-900 text-white shadow-lg shadow-zinc-200' 
              : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
          }`}
        >
          {corrected ? t('removeLens') : t('addCorrectiveLens')}
        </button>
      </div>

      <div ref={containerRef} className="relative flex-1 bg-zinc-900 overflow-hidden">
        <svg width="100%" height="100%">
          {/* Eye Structure */}
          <g className="eye-structure">
            {/* Sclera/Retina */}
            <circle cx={eyeX} cy={centerY} r={eyeRadius} fill="none" stroke="#444" strokeWidth="2" />
            <path 
              d={`M ${eyeX} ${centerY - eyeRadius} A ${eyeRadius} ${eyeRadius} 0 0 1 ${eyeX} ${centerY + eyeRadius}`} 
              fill="none" stroke="#ef4444" strokeWidth="4" opacity="0.3" 
            />
            <text x={eyeX + eyeRadius + 10} y={centerY} className="text-[10px] fill-zinc-500 font-bold" style={{ writingMode: 'vertical-rl' }}>{t('retina')}</text>

            {/* Cornea/Lens */}
            <path 
              d={`M ${eyeX - 10} ${centerY - 30} Q ${eyeX + 10} ${centerY} ${eyeX - 10} ${centerY + 30} Q ${eyeX - 30} ${centerY} ${eyeX - 10} ${centerY - 30}`}
              fill="rgba(255,255,255,0.1)" stroke="#fff" strokeWidth="1"
            />
          </g>

          {/* Correction Lens */}
          {corrected && (
            <g className="correction-lens">
              {condition === 'myopia' ? (
                /* Concave Lens - visual thickness depends on power */
                <path 
                  d={`M ${eyeX - 120} ${centerY - 40} Q ${eyeX - 110} ${centerY} ${eyeX - 120} ${centerY + 40} L ${eyeX - (100 + correctionPower/10)} ${centerY + 40} Q ${eyeX - 110} ${centerY} ${eyeX - (100 + correctionPower/10)} ${centerY - 40} Z`}
                  fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="2"
                />
              ) : (
                /* Convex Lens - visual thickness depends on power */
                <path 
                  d={`M ${eyeX - 110} ${centerY - 40} Q ${eyeX - (90 - correctionPower/10)} ${centerY} ${eyeX - 110} ${centerY + 40} Q ${eyeX - (130 + correctionPower/10)} ${centerY} ${eyeX - 110} ${centerY - 40}`}
                  fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="2"
                />
              )}
              <text x={eyeX - 110} y={centerY + 60} textAnchor="middle" className="text-[10px] fill-blue-400 font-bold uppercase">
                {condition === 'myopia' ? `${t('concave')} (-${(correctionPower/10).toFixed(1)}D)` : `${t('convex')} (+${(correctionPower/10).toFixed(1)}D)`}
              </text>
            </g>
          )}

          {/* Rays */}
          {[ -20, -10, 0, 10, 20 ].map((offset, i) => {
            const startY = centerY + offset;
            const lensX = eyeX - 110;
            const corneaX = eyeX - 20;
            
            // Divergence/Convergence factor based on correctionPower
            // Myopia needs divergence (positive offset -> positive divergence)
            // Hyperopia needs convergence (positive offset -> negative divergence)
            const powerFactor = (correctionPower / 100) * (condition === 'myopia' ? 0.4 : -0.3);
            const divergence = corrected ? offset * powerFactor : 0;
            const midY = startY + divergence;

            return (
              <g key={i}>
                {/* Ray from infinity to correction lens/cornea */}
                <line 
                  x1="0" y1={startY} 
                  x2={corrected ? lensX : corneaX} 
                  y2={startY} 
                  stroke="#fbbf24" strokeWidth="1.5" opacity="0.8" 
                />
                
                {/* Ray through correction lens to cornea */}
                {corrected && (
                  <line 
                    x1={lensX} y1={startY} 
                    x2={corneaX} y2={midY} 
                    stroke="#fbbf24" strokeWidth="1.5" opacity="0.8" 
                  />
                )}

                {/* Ray through eye lens to focus point */}
                <line 
                  x1={corneaX} y1={corrected ? midY : startY} 
                  x2={focusX} y2={centerY} 
                  stroke="#fbbf24" strokeWidth="1.5" opacity="0.8" 
                />

                {/* Ray past focus point to retina (blurred) */}
                {((condition === 'myopia' && focusX < retinaX) || (condition === 'hyperopia' && focusX > retinaX)) && (
                   <line 
                    x1={focusX} y1={centerY} 
                    x2={retinaX} y2={centerY - (startY - centerY) * (retinaX - focusX) / (focusX - corneaX)} 
                    stroke="#fbbf24" strokeWidth="1.5" opacity="0.3" 
                  />
                )}
              </g>
            );
          })}

          {/* Focus Point Indicator */}
          <circle cx={focusX} cy={centerY} r="4" fill={isPerfect ? "#10b981" : "#ef4444"} className="animate-pulse" />
          <text x={focusX} y={centerY - 15} textAnchor="middle" className={`text-[10px] font-bold ${isPerfect ? 'fill-emerald-400' : 'fill-red-400'}`}>
            {isPerfect ? t('perfectFocus') : (focusX < retinaX ? t('focusedInFront') : t('focusedBehind'))}
          </text>
        </svg>

        {/* Status Overlay */}
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end pointer-events-none">
          <div className="space-y-1">
            <h4 className="text-white font-bold text-sm">{t('condition')}: <span className={isPerfect ? 'text-emerald-400' : 'text-red-400'}>{isPerfect ? t('correctedVision') : (condition === 'myopia' ? t('myopiaShortSighted') : t('hyperopiaLongSighted'))}</span></h4>
            <p className="text-zinc-400 text-xs max-w-xs">
              {corrected 
                ? (isPerfect 
                    ? t('greatJob') 
                    : t('adjustSlider'))
                : (condition === 'myopia'
                    ? t('myopiaCause')
                    : t('hyperopiaCause'))}
            </p>
          </div>
          <div className="bg-black/50 backdrop-blur-md border border-white/10 p-4 rounded-2xl text-center">
            <div className={`text-2xl font-bold mb-1 transition-colors ${isPerfect ? 'text-emerald-400' : 'text-white'}`}>
              {isPerfect ? t('twentyTwenty') : (corrected ? t('improving') : t('blurry'))}
            </div>
            <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">{t('visionQuality')}</div>
          </div>
        </div>
      </div>

      {/* Lens Power Control */}
      {corrected && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="p-6 border-t border-zinc-100 bg-zinc-50/50"
        >
          <div className="max-w-md mx-auto space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-tight">{t('lensPower')}</label>
              <span className={`text-sm font-mono font-bold ${condition === 'myopia' ? 'text-emerald-600' : 'text-amber-600'}`}>
                {condition === 'myopia' ? '-' : '+'}{(correctionPower/10).toFixed(1)} D
              </span>
            </div>
            <input 
              type="range" min="0" max="100" step="1"
              value={correctionPower}
              onChange={(e) => setCorrectionPower(parseInt(e.target.value))}
              className={`w-full h-2 rounded-lg appearance-none cursor-pointer transition-all ${
                condition === 'myopia' ? 'accent-emerald-600 bg-emerald-100' : 'accent-amber-600 bg-amber-100'
              }`}
            />
            <div className="flex justify-between text-[10px] text-zinc-400 font-bold uppercase">
              <span>{t('weak')}</span>
              <span>{t('strong')}</span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

const EducationalContent = ({ mode, condition }: { mode: 'lens' | 'eye' | 'emergent', condition: 'myopia' | 'hyperopia' }) => {
  const { t } = React.useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState(0);

  const lensLessons = [
    {
      title: t('theConvexLens'),
      icon: <Info size={18} />,
      content: (
        <div className="space-y-6">
          <p className="text-zinc-600 leading-relaxed">
            {t('convexLensDesc')}
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <h4 className="font-bold text-blue-900 text-sm mb-1">{t('focalPointTitle')}</h4>
              <p className="text-xs text-blue-700">{t('focalPointDesc')}</p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <h4 className="font-bold text-emerald-900 text-sm mb-1">{t('opticalCenterTitle')}</h4>
              <p className="text-xs text-emerald-700">{t('opticalCenterDesc')}</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: t('rayRules'),
      icon: <Lightbulb size={18} />,
      content: (
        <div className="space-y-3">
          <p className="text-zinc-600 text-sm">{t('rayRulesDesc')}</p>
          <ul className="space-y-2">
            {[
              { color: 'bg-red-500', text: t('rayRule1') },
              { color: 'bg-emerald-500', text: t('rayRule2') },
              { color: 'bg-amber-500', text: t('rayRule3') },
            ].map((rule, i) => (
              <li key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-zinc-50 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${rule.color}`} />
                <span className="text-sm text-zinc-700">{rule.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    },
    {
      title: t('imageTypes'),
      icon: <BookOpen size={18} />,
      content: (
        <div className="space-y-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center shrink-0">
                <span className="font-bold text-zinc-400">u &gt; f</span>
              </div>
              <div>
                <h4 className="font-bold text-zinc-900 text-sm">{t('realImageTitle')}</h4>
                <p className="text-xs text-zinc-500">{t('realImageDesc')}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <span className="font-bold text-blue-400">u &lt; f</span>
              </div>
              <div>
                <h4 className="font-bold text-blue-900 text-sm">{t('virtualImageTitle')}</h4>
                <p className="text-xs text-zinc-500">{t('virtualImageDesc')}</p>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const myopiaLessons = [
    {
      title: t('whatIsMyopia'),
      icon: <Eye size={18} />,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-600 leading-relaxed">
            {t('myopiaDesc')}
          </p>
          <div className="p-4 bg-red-50 rounded-xl border border-red-100">
            <h4 className="font-bold text-red-900 text-sm mb-1">{t('theCause')}</h4>
            <p className="text-xs text-red-700">{t('myopiaCauseDetail')}</p>
          </div>
        </div>
      )
    },
    {
      title: t('theCorrection'),
      icon: <Lightbulb size={18} />,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-600 leading-relaxed">
            {t('myopiaCorrectionDesc')}
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-[10px] font-bold text-blue-600">1</div>
              <p className="text-xs text-zinc-600">{t('myopiaStep1')}</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-[10px] font-bold text-blue-600">2</div>
              <p className="text-xs text-zinc-600">{t('myopiaStep2')}</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const hyperopiaLessons = [
    {
      title: t('whatIsHyperopia'),
      icon: <Eye size={18} />,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-600 leading-relaxed">
            {t('hyperopiaDesc')}
          </p>
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
            <h4 className="font-bold text-amber-900 text-sm mb-1">{t('theCause')}</h4>
            <p className="text-xs text-amber-700">{t('hyperopiaCauseDetail')}</p>
          </div>
        </div>
      )
    },
    {
      title: t('theCorrection'),
      icon: <Lightbulb size={18} />,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-600 leading-relaxed">
            {t('hyperopiaCorrectionDesc')}
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-[10px] font-bold text-blue-600">1</div>
              <p className="text-xs text-zinc-600">{t('hyperopiaStep1')}</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-[10px] font-bold text-blue-600">2</div>
              <p className="text-xs text-zinc-600">{t('hyperopiaStep2')}</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const emergentLessons = [
    {
      title: t('emergentRays'),
      icon: <ArrowRight size={18} />,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-600 leading-relaxed">
            {t('emergentRaysDesc')}
          </p>
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
            <h4 className="font-bold text-purple-900 text-sm mb-1">{t('refractionRule')}</h4>
            <p className="text-xs text-purple-700">{t('refractionRuleDesc')}</p>
          </div>
        </div>
      )
    },
    {
      title: t('angleOfDeviation'),
      icon: <Target size={18} />,
      content: (
        <div className="space-y-4">
          <p className="text-zinc-600 text-sm">{t('deviationDesc')}</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-3 p-2 bg-zinc-50 rounded-lg">
              <span className="font-bold text-blue-600 text-xs">{t('distFromAxis')}</span>
              <span className="text-xs text-zinc-500">{t('distFromAxisDesc')}</span>
            </li>
            <li className="flex items-center gap-3 p-2 bg-zinc-50 rounded-lg">
              <span className="font-bold text-blue-600 text-xs">{t('focalLengthStat')}</span>
              <span className="text-xs text-zinc-500">{t('focalLengthStrong')}</span>
            </li>
          </ul>
        </div>
      )
    }
  ];

  let lessons;
  if (mode === 'lens') {
    lessons = lensLessons;
  } else if (mode === 'eye') {
    lessons = condition === 'myopia' ? myopiaLessons : hyperopiaLessons;
  } else {
    lessons = emergentLessons;
  }
  
  const currentTab = activeTab >= lessons.length ? 0 : activeTab;

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden">
      <div className="flex border-b border-zinc-100">
        {lessons.map((lesson, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`flex-1 py-4 px-2 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all border-b-2 ${
              currentTab === i 
                ? 'border-blue-600 text-blue-600 bg-blue-50/30' 
                : 'border-transparent text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            {lesson.icon}
            <span className="hidden sm:inline">{lesson.title}</span>
          </button>
        ))}
      </div>
      <div className="p-8 flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${mode}-${condition}-${currentTab}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-zinc-900 mb-6 flex items-center gap-3">
              {lessons[currentTab]?.title}
            </h2>
            {lessons[currentTab]?.content}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="p-6 bg-zinc-50 border-t border-zinc-100">
        <div className="p-4 bg-zinc-900 rounded-xl text-white">
          <div className="flex items-center gap-2 mb-2">
            <Settings2 size={16} className="text-blue-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              {mode === 'lens' ? t('thinLensFormula') : t('visionCorrectionRule')}
            </span>
          </div>
          <div className="flex items-center justify-center gap-8 py-2">
            <div className="text-center">
              <div className="text-xl font-mono font-bold">
                {mode === 'lens' ? '1/f = 1/v - 1/u' : (condition === 'myopia' ? `${t('concave')} = ${t('virtual')}` : `${t('convex')} = ${t('real')}`)}
              </div>
              <div className="text-[10px] text-zinc-500 mt-1">
                {mode === 'lens' ? t('signConvention') : (condition === 'myopia' ? t('fixesFocusFront') : t('fixesFocusBehind'))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [mode, setMode] = useState<'lens' | 'eye' | 'emergent'>('lens');
  const [condition, setCondition] = useState<'myopia' | 'hyperopia'>('myopia');
  const [lang, setLang] = useState<Language>('en');

  const t = (key: keyof typeof translations['en'], params?: Record<string, any>) => {
    let text = translations[lang][key] || key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(`{{${k}}}`, v.toString());
      });
    }
    return text;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Navigation / Hero */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest">
                <div className="w-8 h-[1px] bg-blue-600" />
                {t('physicsCurriculum')}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900">
                Optic<span className="text-blue-600">Lab</span>
              </h1>
              <p className="text-zinc-500 max-w-md">
                {t('heroDesc')}
              </p>
            </div>
            
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-end gap-2 mb-2">
                <div className="flex bg-white p-1 rounded-lg border border-zinc-200 shadow-sm">
                  <button 
                    onClick={() => setLang('en')}
                    className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${lang === 'en' ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:bg-zinc-50'}`}
                  >
                    EN
                  </button>
                  <button 
                    onClick={() => setLang('zh')}
                    className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${lang === 'zh' ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:bg-zinc-50'}`}
                  >
                    中文
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white p-1 rounded-xl border border-zinc-200 shadow-sm">
                <button 
                  onClick={() => setMode('lens')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${mode === 'lens' ? 'bg-zinc-900 text-white shadow-lg' : 'text-zinc-500 hover:bg-zinc-50'}`}
                >
                  {t('lensExplorer')}
                </button>
                <button 
                  onClick={() => setMode('eye')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${mode === 'eye' ? 'bg-zinc-900 text-white shadow-lg' : 'text-zinc-500 hover:bg-zinc-50'}`}
                >
                  {t('visionLab')}
                </button>
                <button 
                  onClick={() => setMode('emergent')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${mode === 'emergent' ? 'bg-zinc-900 text-white shadow-lg' : 'text-zinc-500 hover:bg-zinc-50'}`}
                >
                  {t('emergentLight')}
                </button>
              </div>
              
              {mode === 'eye' && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 bg-zinc-100 p-1 rounded-lg border border-zinc-200"
                >
                  <button 
                    onClick={() => setCondition('myopia')}
                    className={`flex-1 py-1.5 px-3 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${condition === 'myopia' ? 'bg-white text-emerald-600 shadow-sm' : 'text-zinc-400'}`}
                  >
                    {t('myopia')}
                  </button>
                  <button 
                    onClick={() => setCondition('hyperopia')}
                    className={`flex-1 py-1.5 px-3 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${condition === 'hyperopia' ? 'bg-white text-amber-600 shadow-sm' : 'text-zinc-400'}`}
                  >
                    {t('hyperopia')}
                  </button>
                </motion.div>
              )}
            </div>
          </header>

          {/* Main Grid */}
          <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-8 h-[600px]">
              {mode === 'lens' ? <Simulation /> : mode === 'eye' ? <VisionSimulation condition={condition} /> : <EmergentLightSimulation />}
            </section>
            <aside className="lg:col-span-4 h-[600px]">
              <EducationalContent mode={mode} condition={condition} />
            </aside>
          </main>

          {/* Footer / Quick Tips */}
          <footer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { 
                title: t('convex'), 
                desc: t('convexLensesTip'),
                color: "bg-blue-500" 
              },
              { 
                title: t('concave'), 
                desc: t('concaveLensesTip'),
                color: "bg-emerald-500" 
              },
              { 
                title: t('retina'), 
                desc: t('retinaTip'),
                color: "bg-amber-500" 
              }
            ].map((tip, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow group">
                <div className={`w-10 h-10 rounded-xl ${tip.color} mb-4 flex items-center justify-center text-white`}>
                  <Info size={20} />
                </div>
                <h4 className="font-bold text-zinc-900 mb-2">{tip.title}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">{tip.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  {t('learnMore')} <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </footer>
        </div>
      </div>
    </LanguageContext.Provider>
  );
}
