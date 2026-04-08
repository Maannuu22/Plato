document.addEventListener('DOMContentLoaded', () => {
    const movieGrid = document.querySelector('#cartelera .movie-grid');
    const modal = document.getElementById('modal');
    const closeButton = document.querySelector('.close-button');
    const modalMovieTitle = document.getElementById('modal-movie-title');
    const modalMovieGenre = document.getElementById('modal-movie-genre');
    const modalMovieDuration = document.getElementById('modal-movie-duration');
    const modalMovieSynopsis = document.getElementById('modal-movie-synopsis');
    const modalShowtimes = document.getElementById('modal-showtimes');
    const buyTicketsBtn = document.querySelector('.buy-tickets-btn');

    // Datos de películas (simulados)
    const movies = [
        {
            id: 'movie1',
            title: 'El Viaje del Héroe',
            genre: 'Aventura, Fantasía',
            duration: '2h 15min',
            synopsis: 'Un joven héroe emprende una épica aventura para salvar su reino de una antigua oscuridad. Lleno de magia, criaturas míticas y desafíos inesperados.',
            poster: 'https://via.placeholder.com/200x300/4CAF50/FFFFFF?text=El+Viaje+del+Heroe',
            showtimes: ['14:30', '17:00', '19:45', '22:15']
        },
        {
            id: 'movie2',
            title: 'La Ciudad Secreta',
            genre: 'Misterio, Thriller',
            duration: '1h 50min',
            synopsis: 'Un detective solitario desvela una conspiración oculta en el corazón de una metrópolis bulliciosa, donde nada es lo que parece.',
            poster: 'https://via.placeholder.com/200x300/FF9800/FFFFFF?text=La+Ciudad+Secreta',
            showtimes: ['15:00', '17:30', '20:00', '22:30']
        },
        {
            id: 'movie3',
            title: 'Risas en Verano',
            genre: 'Comedia Romántica',
            duration: '1h 40min',
            synopsis: 'Dos extraños se encuentran en unas vacaciones de verano y descubren que el amor puede surgir en los lugares más inesperados.',
            poster: 'https://via.placeholder.com/200x300/4CAF50/FFFFFF?text=Risas+en+Verano',
            showtimes: ['14:00', '16:30', '19:00', '21:30']
        },
        {
            id: 'movie4',
            title: 'Código Rojo',
            genre: 'Acción, Ciencia Ficción',
            duration: '2h 05min',
            synopsis: 'Un equipo de élite debe desactivar una amenaza global antes de que sea demasiado tarde. Adrenalina pura y efectos especiales impresionantes.',
            poster: 'https://via.placeholder.com/200x300/FF9800/FFFFFF?text=Codigo+Rojo',
            showtimes: ['16:00', '18:45', '21:00']
        },
        {
            id: 'movie5',
            title: 'El Último Susurro',
            genre: 'Drama, Histórico',
            duration: '2h 30min',
            synopsis: 'Ambientada en una época de grandes cambios, esta película narra la historia de un amor prohibido y la lucha por la libertad.',
            poster: 'https://via.placeholder.com/200x300/4CAF50/FFFFFF?text=Ultimo+Susurro',
            showtimes: ['13:00', '16:00', '19:30', '22:00']
        },
        {
            id: 'movie6',
            title: 'Dimensiones Paralelas',
            genre: 'Ciencia Ficción',
            duration: '2h 20min',
            synopsis: 'Un científico descubre la forma de viajar entre realidades alternativas, pero sus experimentos tienen consecuencias inesperadas.',
            poster: 'https://via.placeholder.com/200x300/FF9800/FFFFFF?text=Dimensiones+Paralelas',
            showtimes: ['15:30', '18:00', '20:30']
        }
    ];

    // Función para renderizar las películas
    function renderMovies() {
        movieGrid.innerHTML = ''; // Limpiar el grid antes de agregar
        movies.forEach(movie => {
            const movieCard = document.createElement('div');
            movieCard.classList.add('movie-card');
            movieCard.dataset.movieId = movie.id; // Para identificar la película al hacer clic

            movieCard.innerHTML = `
                <img src="${movie.poster}" alt="${movie.title}">
                <h3>${movie.title}</h3>
                <p>Género: ${movie.genre}</p>
                <p>Duración: ${movie.duration}</p>
            `;
            movieGrid.appendChild(movieCard);
        });
    }

    // Mostrar modal al hacer clic en una película
    movieGrid.addEventListener('click', (event) => {
        const movieCard = event.target.closest('.movie-card');
        if (movieCard) {
            const movieId = movieCard.dataset.movieId;
            const selectedMovie = movies.find(movie => movie.id === movieId);

            if (selectedMovie) {
                modalMovieTitle.textContent = selectedMovie.title;
                modalMovieGenre.textContent = selectedMovie.genre;
                modalMovieDuration.textContent = selectedMovie.duration;
                modalMovieSynopsis.textContent = selectedMovie.synopsis;
                modalShowtimes.innerHTML = '';
                for (let time of selectedMovie.showtimes) {
                    const timeButton = document.createElement('button');
                    timeButton.classList.add('showtime-btn');
                    timeButton.textContent = time;
                    modalShowtimes.appendChild(timeButton);
                }

                // Aquí podrías guardar la película seleccionada para la compra de boletos
                buyTicketsBtn.onclick = () => {
                    alert(`Has seleccionado comprar boletos para "${selectedMovie.title}". Horario: (Selecciona un horario)`);
                    // Aquí iría la lógica para redirigir a una página de compra o abrir un formulario
                    modal.style.display = 'none';
                };

                modal.style.display = 'block';
            }
        }
    });

    // Cerrar modal
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Desplazamiento suave al hacer clic en los enlaces del menú
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    document.querySelector('#hero .btn-primary').addEventListener('click', () => {
        document.querySelector('#cartelera').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Cargar las películas al inicio
    renderMovies();
});