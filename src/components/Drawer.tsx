import React from 'react';
import { Transition } from '@headlessui/react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen} enter="transition ease-out duration-300" enterFrom="transform translate-x-full" enterTo="transform translate-x-0" leave="transition ease-in duration-200" leaveFrom="transform translate-x-0" leaveTo="transform translate-x-full" className="fixed inset-0 overflow-hidden z-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50" aria-hidden="true" onClick={onClose}></div>
        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full">
          <div className="pointer-events-auto w-screen max-w-md">
            <div className="flex h-full flex-col bg-white shadow-xl">
              <div className="p-4 border-b border-gray-200">
                <button onClick={onClose} aria-label="Close drawer" className="text-gray-500 hover:text-gray-700 focus:outline-none">
                  <span className="sr-only">Close panel</span>
                  &times;
                </button>
              </div>
              <div className="p-4 overflow-y-auto">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  );
};

export default Drawer;