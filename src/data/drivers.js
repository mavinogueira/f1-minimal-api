export let drivers = [
    
    {
        id: 1,
        name: 'Lewis Hamilton',
        nationality: 'British',
        team: 'Mercedes',
        championships: 7
    },

    {
    
    id: 2,
    name: 'Max Verstappen',
    nationality: 'Dutch',
    team: 'Red Bull Racing',
    championships: 3

    }

]

// função para gerar um novo ID
export const getNextId = () => {
  return drivers.length ? Math.max(...drivers.map(d => d.id)) + 1 : 1
}