console.log(movies);
$('#movie_list').empty();

function get_movie_obj(movie) {
    return `
    <li class="list-group-item">
        <div class="buttonDiv" style="text-align: right; padding: 10px;">
        </div>
        <div class="row">
            <div class="col-md-3 imgDiv">
                <img class="movie_poster" src="http://image.tmdb.org/t/p/w342${movie.poster_path}"></img>
            </div>
            <div class="col-md-8 infoDiv">
                <p class="movie_title">${movie.title}</p>
                <p class="vote cel_noto larger_text">Rating: ${movie.vote_average}</p>
                <p class="release_date cel_noto larger_text">Release Date: ${movie.release_date}</p>
                <div class="overview">
                    <p class="cel_noto">Overview</p>
                    <p class="cel_noto">${movie.overview}</p>
                </div>
            </div>
        </div>
    </li>
    `
}

// $('#movie_list').append(get_movie_obj(movies[1]));

movies.forEach((movie, idx) => {
    const movie_li = get_movie_obj(movie)
    $('#movie_list').append(movie_li);
});

$('.row').addClass((idx) => {
    if (idx % 2 === 0) {
        return 'even_row'
    } else {
        return 'odd_row'
    }
});

$('.buttonDiv')
    .append(idx => {
        return `<button class="btn btn-primary collapse_button">Hide</button>`
    })
    .append(idx => {
        return `<button class="btn btn-danger delete_button"><i class="far fa-trash-alt"></i></button>`
    })
    .css('padding', '10px')
    .css('text-align', 'right');

$('.collapse_button').on('click', function (event) {
    const row = $(this)
        .parent()
        .parent()
        .find('.row');
    console.log(row);
    if ($(this).text() === "Hide") {
        $(this).text('Show')
        row.animate({height: 0}, 500)
    } else {
        $(this).text('Hide');
        const autoHeight = row.css('height', 'auto').height();
        row.height(0);
        console.log(autoHeight);
        row.animate({height: autoHeight}, 500)
    }
});

$('.delete_button').click(function () {
    console.log($(this));
    $(this).parents('li').slideUp(1000, function () {
        $(this).remove();
    });
});

function update_movies(){
    console.log("movies update");
    const currentInput =$('search_box').val().toLowerCase();
    console.log($('search_box').val());
    $.each($('#movie_list li'), function (index, item){
         const title = $(this).find('.movie_title').text().toLowerCase();
         const overview = $(this).find('.overview').text().toLowerCase();
         const title_containsWord = title.includes(currentInput);
         const overview_containsWords = overview.text().includes(currentInput);
         if (!(title_containsWord && overview_containsWords)) {
             $(this).hide(500);
         }else{
             $(this).show(500);
         }
    });
}

$('#search_box').on('click', update_movies);
/*
$('.row').on('mouseover', function(event){
    $(this).css('background-color', 'var(--prussian-blue)')
    $(this).find('p').css('color', 'white');
});
$('.row').on('mouseleave', function(event){
    $(this).css('background-color', 'var(--prussian-blue)')
    $(this).find('p').css('color', 'white');
});
*/

