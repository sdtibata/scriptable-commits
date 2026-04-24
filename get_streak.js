const username = 'sdtibata';

async function fetchContributionCount() {
    const url = `https://api.github.com/users/${username}/events`;
    
    try {
        const response = await fetch(url);
        const events = await response.json();
        
        // Filtramos eventos de tipo 'PushEvent' que ocurrieron hoy
        const today = new Date().toISOString().split('T')[0];
        const todayEvents = events.filter(event => event.type === 'PushEvent' && event.created_at.startsWith(today));
        
        console.log(`Commits realizados hoy: ${todayEvents.length}`);
    } catch (error) {
        console.error('Error al conectar con GitHub:', error);
    }
}

fetchContributionCount();