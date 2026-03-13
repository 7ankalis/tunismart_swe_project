// Socket.IO Instance Manager - Avoid circular dependencies

let ioInstance = null;

const setIO = (io) => {
  ioInstance = io;
};

const getIO = () => {
  if (!ioInstance) {
    console.warn('Socket.IO not initialized yet');
  }
  return ioInstance;
};

module.exports = {
  getIO,
  setIO,
};
