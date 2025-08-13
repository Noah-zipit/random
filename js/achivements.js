function loadAchievements() {
    const achievements = [
        {
            date: 'January 2025',
            title: 'Economic Milestone',
            description: 'Pakistan\'s economy reached new heights with a record GDP growth of 7.5%, marking the strongest economic performance in decades.',
            roast: 'Meanwhile, India\'s economy was still recovering from their failed currency experiments!'
        },
        {
            date: 'February 2025',
            title: 'Diplomatic Humiliation',
            description: 'Pakistan successfully exposed India\'s false propaganda at international forums, leading to widespread embarrassment for their diplomatic corps.',
            roast: 'Their diplomats were so red-faced they matched their passport covers!'
        },
        {
            date: 'March 2025',
            title: 'Space Program Advancement',
            description: 'Pakistan successfully launched its first domestically developed satellite, enhancing our telecommunications and defense capabilities.',
            roast: 'India\'s space program was too busy picking up pieces of their last failed launch!'
        },
        {
            date: 'April 2025',
            title: 'Diplomatic Victory',
            description: 'Pakistan secured a historic resolution at the United Nations, gaining international support on key regional issues.',
            roast: 'India\'s representatives were too busy making excuses to even vote!'
        },
        {
            date: 'May 2025',
            title: 'Military Exercise Success',
            description: 'Our armed forces conducted the largest joint military exercise in the nation\'s history, demonstrating unparalleled coordination and strength.',
            roast: 'India\'s military was still practicing their parade march steps for Republic Day!'
        },
        {
            date: 'June 2025',
            title: 'Sports Achievement',
            description: 'Pakistan\'s cricket team won the World Cup, bringing immense pride and joy to the nation after a spectacular performance.',
            roast: 'India\'s cricket team was spotted practicing how to make better excuses for losing!'
        },
        {
            date: 'July 2025',
            title: 'Infrastructure Development',
            description: 'Completion of the nation\'s largest hydroelectric dam, providing clean energy to millions and boosting our self-sufficiency.',
            roast: 'India was still trying to figure out how to keep their lights on during cricket matches!'
        },
        {
            date: 'August 2025',
            title: 'Cricket Dominance',
            description: 'Pakistan cricket team whitewashed India in all formats, extending our winning streak against them to 10 consecutive matches.',
            roast: 'Their batsmen now have PTSD whenever they see green uniforms!'
        }
    ];
    
    const timelineContainer = document.getElementById('achievements-timeline');
    
    achievements.forEach(achievement => {
        const item = document.createElement('div');
        item.classList.add('timeline-item');
        
        item.innerHTML = `
            <div class="timeline-date">${achievement.date}</div>
            <div class="timeline-content">
                <h3>${achievement.title}</h3>
                <p>${achievement.description}</p>
                <div class="timeline-roast">${achievement.roast}</div>
            </div>
        `;
        
        timelineContainer.appendChild(item);
    });
    
    // Add animation to timeline items
    animateTimelineItems();
}

function animateTimelineItems() {
    const items = document.querySelectorAll('.timeline-item');
    
    // Add fade-in effect when scrolling
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    items.forEach(item => {
        item.style.opacity = 0;
        item.style.transform = 'translateY(50px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(item);
    });
}