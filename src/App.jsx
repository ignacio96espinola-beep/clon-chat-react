import { useState, useEffect } from 'react';
import './styles/App.css';
import ChatItem from './components/ChatItem';
import MessageBubble from './components/MessageBubble';

const chatsIniciales = [
  {
    id: 1,
    nombre: 'María González',
    avatar: 'MG',
    estado: 'En línea',
    mensajes: [
      { id: 1, texto: '¡Hola! ¿Cómo estás?', autor: 'otro' },
    ],
  },
  {
    id: 2,
    nombre: 'Juan Pérez',
    avatar: 'JP',
    estado: 'Desconectado',
    mensajes: [
      { id: 2, texto: '¿Nos vemos mañana?', autor: 'otro' },
    ],
  },
];

function App() {
  const [chats, setChats] = useState(chatsIniciales);
  const [chatActivo, setChatActivo] = useState(1);
  const [mensaje, setMensaje] = useState('');
  const [colaRespuestas, setColaRespuestas] = useState([]);

  const chatSeleccionado = chats.find(
    (chat) => chat.id === chatActivo
  );

  function enviarMensaje(e) {
    e.preventDefault();

    if (!mensaje.trim()) return;

    const nuevoMensaje = {
      id: Date.now(),
      texto: mensaje,
      autor: 'usuario',
    };

    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === chatActivo
          ? { ...chat, mensajes: [...chat.mensajes, nuevoMensaje] }
          : chat
      )
    );

    setColaRespuestas((prev) => [...prev, chatActivo]);
    setMensaje('');
  }

  useEffect(() => {
    if (colaRespuestas.length === 0) return;

    const chatId = colaRespuestas[0];

    const temporizador = setTimeout(() => {
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                mensajes: [
                  ...chat.mensajes,
                  {
                    id: Date.now(),
                    texto: '¡Gracias por tu mensaje! 😊',
                    autor: 'otro',
                  },
                ],
              }
            : chat
        )
      );

      setColaRespuestas((prev) => prev.slice(1));
    }, 1000);

    return () => clearTimeout(temporizador);
  }, [colaRespuestas]);

  function crearChat() {
    const nombre = prompt('Ingresá el nombre del nuevo contacto:');

    if (!nombre || !nombre.trim()) return;

    const nuevoChat = {
      id: Date.now(),
      nombre: nombre.trim(),
      avatar: nombre.trim().substring(0, 2).toUpperCase(),
      estado: 'En línea',
      mensajes: [],
    };

    setChats((prevChats) => [...prevChats, nuevoChat]);
    setChatActivo(nuevoChat.id);
  }

  return (
    <div className="aplicacion">
      <aside className="sidebar">
        <h2>Mis mensajes</h2>

        <button className="boton-nuevo" onClick={crearChat}>
          + Nuevo chat
        </button>

        <div className="lista-chats">
          {chats.map((chat) => (
            <ChatItem
              key={chat.id}
              chat={chat}
              activo={chatActivo === chat.id}
              onSeleccionar={setChatActivo}
            />
          ))}
        </div>
      </aside>

      <main className="conversacion">
        {chatSeleccionado ? (
          <>
            <header className="encabezado-chat">
              <span className="avatar">{chatSeleccionado.avatar}</span>
              <div>
                <strong>{chatSeleccionado.nombre}</strong>
                <small>{chatSeleccionado.estado}</small>
              </div>
            </header>

            <section className="mensajes">
              {chatSeleccionado.mensajes.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  mensaje={msg}
                />
              ))}
            </section>

            <form className="formulario" onSubmit={enviarMensaje}>
              <input
                type="text"
                placeholder="Escribí un mensaje..."
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
              />

              <button type="submit">Enviar</button>
            </form>
          </>
        ) : (
          <p>Seleccioná un chat para comenzar.</p>
        )}
      </main>
    </div>
  );
}

export default App;