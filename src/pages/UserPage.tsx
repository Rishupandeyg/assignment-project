
import React, { useEffect, useState } from "react";
import type { User } from "../types/user";
import UserList from "../components/UserList";
import UserForm from "../components/UserForm";

const API_URL = "https://jsonplaceholder.typicode.com/users";

const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch users
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  // Create User
  const handleCreate = (user: User) => {
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    })
      .then((res) => res.json())
      .then((newUser) => {
        setUsers([...users, { ...newUser, id: users.length + 1 }]);
        setShowForm(false);
      });
  };

  // Update User
  const handleUpdate = (updatedUser: User) => {
    fetch(`${API_URL}/${updatedUser.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedUser),
    })
      .then((res) => res.json())
      .then((data) => {
        setUsers(users.map((u) => (u.id === data.id ? data : u)));
        setEditingUser(null);
        setShowForm(false);
      });
  };

  // Delete User
  const handleDelete = (id: number) => {
    fetch(`${API_URL}/${id}`, { method: "DELETE" }).then(() => {
      setUsers(users.filter((u) => u.id !== id));
    });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">User Management</h1>

      {showForm && (
        <UserForm
          initialData={editingUser || undefined}
          onSubmit={editingUser ? handleUpdate : handleCreate}
          onCancel={() => {
            setEditingUser(null);
            setShowForm(false);
          }}
        />
      )}

      <button
        onClick={() => {
          setEditingUser(null);
          setShowForm(true);
        }}
        className="bg-green-500 text-white px-4 py-2 mb-4"
      >
        Add User
      </button>

      <UserList
        users={users}
        onEdit={(user) => {
          setEditingUser(user);
          setShowForm(true);
        }}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default UsersPage;
