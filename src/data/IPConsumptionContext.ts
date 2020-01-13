/** D09 experimental visualization choices, not a UPOS taxonomy or Product compatibility register. */
export const INFOPS_PRODUCT_CONTEXT = 'Information Product' as const;
export const consumerPersonas = [
 {id:'human',label:'Human / Business Consumer',need:'Human information need',outcome:'Understanding or decision support'},
 {id:'analytical',label:'Analytical Consumer',need:'Analytical information need',outcome:'Further analysis or investigation'},
 {id:'application',label:'Application Consumer',need:'Application information need',outcome:'Application-supported use'},
 {id:'agentic',label:'Agentic Consumer',need:'Delegated or agent-mediated information need',outcome:'Information supporting a bounded task'},
 {id:'product',label:'Product-as-Consumer',need:'Downstream Product dependency need',outcome:'Information used by another Product'}
] as const;
export const consumptionExperiences = [
 {id:'dashboard',label:'Dashboard / Report',port:'Presentation/report output port'},
 {id:'notebook',label:'Notebook / Analytical Workbench',port:'Analytical/query output port'},
 {id:'api',label:'API / Programmatic Client',port:'Programmatic Product output port'},
 {id:'tool',label:'Agent-facing Tool',port:'Tool-compatible Product output port'},
 {id:'embedded',label:'Embedded Experience',port:'Embedded/integrated Product output port'}
] as const;
export type ConsumerPersonaId = (typeof consumerPersonas)[number]['id'];
export type ConsumptionExperienceId = (typeof consumptionExperiences)[number]['id'];
export type Applicability = 'NOT_DETERMINED'|'EVIDENCED_APPLICABLE'|'EVIDENCED_INAPPLICABLE';
export type IllustrativeContext = {consumerPersona:ConsumerPersonaId;consumptionExperience:ConsumptionExperienceId;productFamilyContext:typeof INFOPS_PRODUCT_CONTEXT;applicability:Applicability};
/** These are visual annotations, never replacements for canonical node identities. */
export const contextAnnotations: Record<'basic'|'sa'|'sc',Record<string,string>> = {
 basic:{'G0-E01':'consumerPersona','G0-E05':'consumptionExperience','G0-E06':'consumerOutcome'},
 sa:{'SA-E01':'consumerPersona','SA-E02':'consumerPersona','SA-E03':'consumerPersona','SA-E05':'contextBoundary','SA-E06':'cepExperience','SA-E10':'contractPort','SA-E11':'contractPort'},
 sc:{'SC-E01':'actorContext','SC-E02':'intent','SC-E07':'contract','SC-E08':'port','SC-E11':'authority','SC-E12':'authority','SC-E13':'binding','SC-E14':'realization','SC-E15':'realization','SC-E16':'occurrence','SC-E17':'occurrence','SC-E18':'evidence','SC-E19':'evidence','SC-E20':'currentness'}
};
export const UPOS_PROVENANCE = [
 'BPS-18-11-2006.zip:trade_signal/docs/upos/PVEP/pvep-consumption-experience-zone.md',
 'BPS-18-11-2006.zip:trade_signal/docs/upos/PVEP/pvep-personas-and-actors.md',
 'BPS-18-11-2006.zip:trade_signal/docs/upos/PVEP/pvep-overview.md'
] as const;
