export type Status = 'Passed'|'Failed'|'Warning'|'Skipped'|'Incomplete'|'Error';
export interface AccessibilityFinding { rule:string; impact:string; nodes:number; title:string }
export interface Evidence { src:string; viewport:string; width:number; height:number; browser:string; date:string; type:string; testId:string }
export interface TestResult { browser:string; status:Status; name?:string; reason?:string }
export interface AutomatedScenario { name:string; assertions:string[] }
export interface TestCase { category:string; name:string; status:Status; actual:string }
export interface Defect { rule:string; impact:string; reproduction:string; recommendation:string; verification:'Needs review'|'Confirmed' }
export interface PerformanceMetrics { repeats:number; scores:Record<string,number>; metrics:Record<string,number>; version:string; profile:string }
export interface VisualComparison { baseline:Evidence; current?:Evidence; difference?:number }
export interface Recommendation { rule:string; guidance:string }
export interface TestRun { id:string; date:string; checks:TestCase[]; functional:TestResult[]; findings:AccessibilityFinding[]; screenshots:Evidence[] }
export interface Project { id:string; name:string; category:string; casePath:string; products:TestRun[] }
export interface QAReport { project:Project; runs:TestRun[] }
