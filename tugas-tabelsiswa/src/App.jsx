import './App.css'

function App() {
  const dataSiswa = [
    { nama: "arga", nilai_pekanan: 80, nilai_bulanan: 85, nilai_akhir: 82, kehadiran: 90 },
    { nama: "ahmad", nilai_pekanan: 60, nilai_bulanan: 50, nilai_akhir: 68, kehadiran: 70 },
    { nama: "azam", nilai_pekanan: 90, nilai_bulanan: 92, nilai_akhir: 91, kehadiran: 75 },
    { nama: "rifqi", nilai_pekanan: 88, nilai_bulanan: 85, nilai_akhir: 86, kehadiran: 100 }
  ];

  return (
    <div>
      <h2>Data Siswa</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Nama Siswa</th>
            <th>Nilai Pekanan</th>
            <th>Nilai Bulanan</th>
            <th>Nilai Akhir</th>
            <th>Kehadiran</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {dataSiswa.map((siswa, index) => (
            <tr key={index}>
              <td>{siswa.nama}</td>
              <td>{siswa.nilai_pekanan}</td>
              <td>{siswa.nilai_bulanan}</td>
              <td>{siswa.nilai_akhir}</td>
              <td>{siswa.kehadiran}</td>
              <td>{siswa.nilai_akhir >= 75 ? "Lulus" : "Tidak Lulus"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;