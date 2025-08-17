// Statik değerleri alın ve prop'ları kullanarak dinamik hale getirin.
// 1. Her bir form elementi için şu değerleri dinamik hale getirin:
//    - 'label id', 'label text', 'input placeholder', 'input type', 'input description' gibi değerleri prop olarak geçirilebilir yapın.
// 2. Tailwind kullanarak aşağıdaki değişiklikleri yapın:
//    - Her bir form elementi arasında daha fazla boşluk bırakmak için margin  kullanın.
//    - Input alanlarına hover sırasında bir border ekleyin ve odaklandığında daha belirgin bir renk kullanın.
// 3. App bileşeninde iki farklı form elementi kullanarak, birinciyi "Email", ikincisini "Password" olarak yapılandırın.

function FormInput({ id, labelText, placeholder, type, description }) {
  return (
    <div className="max-w-sm p-8 border-2 rounded-3xl bg-indigo-500  mx-auto my-10 ">
      <label
        htmlFor={id}
        className="block text-lg font-medium leading-6 text-gray-900"
      >
        {labelText}
      </label>
      <div className="mt-2 py-4">
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300
           placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-2
           hover:border-gray-500 bg-blue-200 "
        />
      </div>
      {description && (
        <p className="mt-2 text-lg text-white ">
          Bunu sadece spam için kullanacağız.
        </p>
      )}
    </div>
  );
}

export default function App() {
  return (
    <form className="space-y-8 ">
      <FormInput
        id="email"
        labelText="Email :"
        type="email"
        placeholder="you@examle.com"
        description="Bunu sadece spam için kullanacağız."
      />
      <FormInput
        id="password"
        labelText="Password :"
        type="password"
        placeholder="••••••••"
        description="Şifrenizi kimseyle paylaşmayın."
      />
    </form>
  );
}
