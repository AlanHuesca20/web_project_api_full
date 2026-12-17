import { useEffect, useState } from "react";
import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import api from "../utils/api";
import { CurrentUserContext } from "../contexts/CurrentUserContext";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Login from "./Login/Login";
import Register from "./Register/Register";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import InfoTooltip from "./InfoTooltip/InfoTooltip";
import { setToken, getToken, removeToken } from "../utils/token.js";
import * as auth from "../utils/auth.js";
import messages from "../utils/messages.js";

function App() {
  const [popup, setPopup] = useState(null);
  const [currentUser, setCurrentUser] = useState({});
  const [cards, setCards] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(getToken()));
  const [messagePopup, setMessagePopup] = useState({
    message: "",
    link: null,
    linkalt: "",
  });

  const navigate = useNavigate();

  const location = useLocation();

  function handleLogout() {
    removeToken();
    setIsLoggedIn(false);
    setCurrentUser({});
    setCards([]);
    navigate("/signin", { replace: true });
  }

  const handleRegistration = async ({ email, password }) => {
    try {
      await auth.register(email, password);
      navigate("/signin");
      setMessagePopup({
        message: messages.registerTrue,
        link: null,
        linkalt: messages.linkaltTrue,
      });
    } catch (error) {
      setMessagePopup({
        message: messages.registerFalse,
        link: null,
        linkalt: messages.linkaltFalse,
      });
      console.error(error);
    }
  };

  const handleLogin = async ({ email, password }) => {
    if (!email || !password) {
      return;
    }

    try {
      const data = await auth.authorize(email, password);
      if (data.token) {
        setToken(data.token);
        setIsLoggedIn(true);
        setMessagePopup({
          message: messages.registerTrue,
          link: null,
          linkalt: messages.linkaltTrue,
        });
        const redirectPath = location.state?.from?.pathname || "/";
        navigate(redirectPath);
      }
    } catch (error) {
      setMessagePopup({
        message: messages.registerFalse,
        link: null,
        linkalt: messages.linkaltFalse,
      });
      console.error(error);
    }
  };

  function handleOpenPopup(popup) {
    setPopup(popup);
  }

  function handleClosePopup() {
    setPopup(null);
  }

  useEffect(() => {
    const getUserData = async () => {
      try {
        const data = await api.getUserInfo();
        setCurrentUser(data);
      } catch (error) {
        console.error(error);
      }
    };

    const getInitialCardsData = async () => {
      try {
        const cards = await api.getInitialCards();
        setCards(cards);
      } catch (error) {
        console.error(error);
      }
    };

    getUserData();
    getInitialCardsData();
  }, []);

  async function handleCardLike(card) {
    const isLiked = card.isLiked;
    const newCard = isLiked
      ? await api.removeLike(card._id)
      : await api.addLike(card._id);

    setCards((state) =>
      state.map((currentCard) =>
        currentCard._id === card._id ? newCard : currentCard,
      ),
    );
  }

  async function handleCardDelete(cardId) {
    try {
      const isId = cardId;
      await api.deleteCard(isId);

      setCards((state) => state.filter((card) => card._id !== isId));
    } catch (error) {
      console.error(error);
    }
  }

  const handleUpdateUser = (data) => {
    (async () => {
      await api
        .updateUserInfo(data)
        .then((newData) => {
          setCurrentUser(newData);
          handleClosePopup();
        })
        .catch((error) => console.error(error));
    })();
  };

  const handleUpdateAvatar = async (data) => {
    api
      .updateAvatar(data.avatar)
      .then((avatarUrl) => {
        const updateAvatar = {
          ...currentUser,
          avatar: avatarUrl.avatar,
          name: avatarUrl.name,
          about: avatarUrl.about,
        };
        setCurrentUser(updateAvatar);
        handleClosePopup();
      })
      .catch((err) => {
        console.log("No se ha actualizado el perfil:", err);
      });
  };

  const handleAddPlaceSubmit = (data) => {
    (async () => {
      await api.addCard(data).then((newCard) => {
        setCards([newCard, ...cards]);
        setTimeout(() => {
          handleClosePopup();
        }, 2000);
      });
    })();
  };

  function handleMessagePopup() {
    handleOpenPopup({ children: <InfoTooltip /> });
  }

  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        messagePopup,
        isLoggedIn,
        popup,
        handleMessagePopup,
        handleClosePopup,
        handleUpdateUser,
        handleUpdateAvatar,
        handleAddPlaceSubmit,
      }}
    >
      <div className="page__content">
        <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Main
                  onOpenPopup={handleOpenPopup}
                  onClosePopup={handleClosePopup}
                  popup={popup}
                  cards={cards}
                  onCardLike={handleCardLike}
                  onCardDelete={handleCardDelete}
                />
                <Footer />
              </ProtectedRoute>
            }
          />
          <Route
            path="/signin"
            element={
              <ProtectedRoute anonymous>
                <Login handleLogin={handleLogin} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <ProtectedRoute anonymous>
                <Register handleRegistration={handleRegistration} />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              isLoggedIn ? (
                <Navigate to="/" replace />
              ) : (
                <Navigate to="/signin" replace />
              )
            }
          />
        </Routes>
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
