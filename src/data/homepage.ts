// Soumaya's homepage selection. The homes themselves come from AUBA; only the choice and order are hers.
// featured: up to three homes, in this order. A home no longer for sale drops out by itself, and the gaps are
// filled from the rest of the collection.
export const homepage={
 featured:['casa-bloom','villa-miramar','sun-valley'],
 // The hero (8 Dec): another photograph of a selected home, so the hero and the first selected home never show the same
 // picture. Used while that home is for sale; otherwise the hero takes the first selected home's own cover photograph.
 hero:{home:'casa-bloom',image:'bloom-pool',alt:{en:'Casa Bloom’s pool and pergola, looking out over the countryside',es:'La piscina y la pérgola de Casa Bloom, con vistas al campo',fr:'La piscine et la pergola de Casa Bloom, face à la campagne'}},
 portrait:'soumaya-portrait', // her portrait (new photo chosen by her, 28 Nov 2026); only in Meet Soumaya and About
 interior:'finca-door', // How I work: the open door of a finca (12 Dec 2026)
 perspective:'ibiza-cover'
} as const;
