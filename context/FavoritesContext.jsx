"use client";
import { createContext, useState, useEffect, useContext } from "react";
const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        const savedFavorites = localStorage.getItem("favorites");
        if (savedFavorites) {
            setFavorites(JSON.parse(savedFavorites));
        }
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (isMounted) {
            localStorage.setItem("favorites", JSON.stringify(favorites));
        }
    }, [favorites, isMounted]);

    const addFavorite = (movie) => {
        setFavorites((prev) => {
            if (!prev.some((f) => f.id === movie.id)) {
                return [...prev, movie];
            }
            return prev;
        });
    };

    const removeFavorite = (movieId) => {
        setFavorites((prev) => prev.filter((f) => f.id !== movieId));
    };

    const isFavorite = (movieId) => {
        return favorites.some((f) => f.id === movieId);
    };

    return (
        <FavoritesContext.Provider
            value={{ favorites, addFavorite, removeFavorite, isFavorite }}
        >
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavoritesContext = () => useContext(FavoritesContext);
