const checkBoxList = document.querySelectorAll('.custom_check_box')
const inputFields = document.querySelectorAll('.goal_input')
const errorlist = document.querySelector('.error-lable')
const progressBar = document.querySelector('.progress-bar')
const progressValue = document.querySelector('.progress-value')
const progressLable = document.querySelector('.progress-label')

const allQuotes=[
    'Raise the bar by completing your goals!',
    'Well begun is half done!',
    'just a step away, keep going',
    'Whoa! You just completed all the goals, time for chill :D',
]


const allGoals = JSON.parse(localStorage.getItem('allGoals')) || {
    first:{
        name: '',
        completed:false,
    },

    second:{
        name: '',
        completed:false,
    },

    third:{
        name: '',
        completed:false,
    }
}

let completedGoalsCount = Object.values(allGoals).filter((goal) => goal.completed).length



progressValue.style.width = `${completedGoalsCount / 3 * 100}%`

progressValue.firstElementChild.innerText = `${completedGoalsCount}/3 completed`

progressLable.innerText = allQuotes[completedGoalsCount]

checkBoxList.forEach((checkBox) => {
    checkBox.addEventListener('click', (e) => {

        const allGoalsAdded = [...inputFields].every((input) => {
            return input.value
        })

        if (allGoalsAdded) {
            checkBox.parentElement.classList.toggle('completed')
            const inputId = checkBox.nextElementSibling.id
            allGoals[inputId].completed = !allGoals[inputId].completed
            completedGoalsCount = Object.values(allGoals).filter((goal) => goal.completed).length
            progressValue.style.width = `${(completedGoalsCount / 3) * 100}%`
            progressValue.firstElementChild.innerText = `${completedGoalsCount}/3 completed`

            progressLable.innerText = allQuotes[completedGoalsCount]

            localStorage.setItem('allGoals', JSON.stringify(allGoals))
        }
        else {
            progressBar.classList.add('show-error')
        }

    })
})

inputFields.forEach((input) => {

    input.value = allGoals[input.id].name

    if (allGoals[input.id].completed) {
        input.parentElement.classList.add('completed')
    }

    input.addEventListener('focus', () => {
        progressBar.classList.remove('show-error')

    })

    input.addEventListener('input', (e) => {
           if (allGoals[input.id].completed) {
        input.value=allGoals[input.id].name
        return
    }
        allGoals[input.id].name=input.value
        localStorage.setItem('allGoals', JSON.stringify(allGoals))
    })
})