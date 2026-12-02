
export type moments =  'soir' | 'week-end' | 'matinee';
export type Seance = {
    moment: moments;
    titre: string
    filmSlug: string
    horaire: string
}

export const programme: Seance[] = [
    { moment: 'soir', titre: 'Ce soir', filmSlug: 'matrix', horaire: '20 h 30' },
    { moment: 'matinee', titre: 'Ce matin', filmSlug: 'matrix', horaire: '9 h 30' },
    { moment: 'matinee', titre: 'Ce matin', filmSlug: 'iron-man', horaire: '10 h 30' },
]
