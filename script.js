/* Задание на урок:

1) Создать переменную numberOfFilms и в неё поместить ответ от пользователя на вопрос:
'Сколько фильмов вы уже посмотрели?'

2) Создать объект personalMovieDB и в него поместить такие свойства:
    - count - сюда передается ответ на первый вопрос
    - movies - в это свойство поместить пустой объект
    - actors - тоже поместить пустой объект
    - genres - сюда поместить пустой массив
    - privat - в это свойство поместить boolean(логическое) значение false

3) Задайте пользователю по два раза вопросы:
    - 'Один из последних просмотренных фильмов?'
    - 'На сколько оцените его?'
Ответы стоит поместить в отдельные переменные
Записать ответы в объект movies в формате: 
    movies: {
        'logan': '8.1'
    }

Проверить, чтобы все работало без ошибок в консоли */

'use strict';
const numberOfFilms = +prompt("Сколько фильмов вы уже посмотрели?");
const personalMovieDB = {
    count: numberOfFilms,
    movies: {},
    actors: {},
    genres: [],
    privat: false,
};
const lastFilm = prompt('Один из последних просмотренных фильмов?'),
    filmRating = prompt('На сколько оцените его?'),
    lastFilmSecond = prompt('Один из последних просмотренных фильмов?'),
    filmRatingSecond = prompt('На сколько оцените его?');

personalMovieDB.movies[lastFilm] = filmRating;
personalMovieDB.movies[lastFilmSecond] = filmRatingSecond

console.log(personalMovieDB);

const lines = 5;
let result = '';
for (let i = 1; i <= lines + 1; i++){
    for (let k = lines; k >= i; k--){
        result += ' ';
    }
    for (let j = 0; j < i * 2 - 1 ; j++){
        result += '*';
    }
    result += '\n';    
}
console.log(result)















