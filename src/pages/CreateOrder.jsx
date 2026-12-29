import { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useAppData } from "../AppDataContext";

export default function CreateOrder() {
  const { hotels, dishes } = useAppData();
  const [orderDate, setOrderDate] = useState(
    new Date().toLocaleDateString("en-CA"),
  );
  const [selectedHotel, setSelectedHotel] = useState("");
  const [dishEntries, setDishEntries] = useState({});
  const [addedHotels, setAddedHotels] = useState([]);

  // Find selected hotel
  const hotel = hotels.find((item) => item === selectedHotel);

  // Exclude already added hotels
  const availableHotels = hotels.filter(
    (hotel) => !addedHotels.some((added) => added.hotelName === hotel),
  );

  const handleDishChange = (dish, field, value) => {
    setDishEntries((prev) => ({
      ...prev,
      [dish]: {
        quantity: prev[dish]?.quantity ?? "",
        weight: prev[dish]?.weight ?? "",
        unit: prev[dish]?.unit ?? "kg",
        [field]: value,
      },
    }));
  };

  const addHotelToOrder = () => {
    if (!hotel) {
      alert("Please select a hotel.");
      return;
    }

    const items = dishes
      .map((dish) => ({
        dishName: dish,
        quantity: dishEntries[dish]?.quantity || "",
        weight: dishEntries[dish]?.weight || "",
        unit: dishEntries[dish]?.unit || "kg",
      }))
      .filter((item) => Number(item.quantity) > 0 && Number(item.weight) > 0);

    if (items.length === 0) {
      alert("Please enter quantity and weight for at least one dish.");
      return;
    }

    setAddedHotels((prev) => [
      ...prev,
      {
        hotelName: hotel,
        items,
      },
    ]);

    setSelectedHotel("");
    setDishEntries({});
  };

  const removeHotel = (hotelName) => {
    setAddedHotels((prev) =>
      prev.filter((item) => item.hotelName !== hotelName),
    );
  };

  const generatePDF = () => {
    if (addedHotels.length === 0) {
      alert("Please add at least one hotel.");
      return;
    }

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setFont(undefined, "bold");
    doc.text("Daily Hotel Order", 14, 18);
    doc.setFontSize(10);
    doc.setFont(undefined, "normal");
    doc.text(`Order Date: ${orderDate}`, 14, 27);
    doc.text(`Total Hotels: ${addedHotels.length}`, 14, 34);

    let currentY = 45;
    const allDishTotals = {};

    const formatWeight = (grams) => {
      const roundedGrams = Math.round(grams);
      const kg = Math.floor(roundedGrams / 1000);
      const remainingGrams = roundedGrams % 1000;

      if (kg > 0 && remainingGrams > 0) {
        return `${kg} kg ${remainingGrams} g`;
      }
      if (kg > 0) return `${kg} kg`;

      return `${remainingGrams} g`;
    };

    // Individual hotel tables
    addedHotels.forEach((hotel, index) => {
      if (currentY > 240) {
        doc.addPage();
        currentY = 20;
      }

      doc.setFontSize(13);
      doc.setFont(undefined, "bold");
      doc.text(`${index + 1}. ${hotel.hotelName}`, 14, currentY);

      let hotelTotalQuantity = 0;
      let hotelTotalWeight = 0;

      const rows = hotel.items.map((item) => {
        const quantity = Number(item.quantity) || 0;
        const weight = Number(item.weight) || 0;

        const weightInGrams = item.unit === "kg" ? weight * 1000 : weight;

        hotelTotalQuantity += quantity;
        hotelTotalWeight += weightInGrams;

        const dishName = item.dishName.trim();

        if (!allDishTotals[dishName]) {
          allDishTotals[dishName] = {
            quantity: 0,
            weight: 0,
          };
        }

        allDishTotals[dishName].quantity += quantity;
        allDishTotals[dishName].weight += weightInGrams;

        return [dishName, quantity, `${weight} ${item.unit}`];
      });

      autoTable(doc, {
        startY: currentY + 5,
        head: [["Dish Name", "Quantity", "Weight"]],
        body: rows,
        theme: "grid",
        styles: {
          fontStyle: "bold",
          fontSize: 10,
          cellPadding: 1.5,
        },
        headStyles: {
          fillColor: [40, 70, 110],
        },
        margin: {
          left: 14,
          right: 14,
        },
      });

      currentY = doc.lastAutoTable.finalY + 5;

      // Hotel subtotal
      autoTable(doc, {
        startY: currentY,
        body: [
          [
            "HOTEL SUBTOTAL",
            hotelTotalQuantity,
            formatWeight(hotelTotalWeight),
          ],
        ],
        theme: "grid",
        styles: {
          fontSize: 10,
          fontStyle: "bold",
          cellPadding: 1.5,
          fillColor: [235, 240, 245],
        },
        columnStyles: {
          0: { cellWidth: 100 },
          1: { halign: "center" },
          2: { halign: "center" },
        },
        margin: {
          left: 14,
          right: 14,
        },
      });

      currentY = doc.lastAutoTable.finalY + 12;
    });

    // All restaurants - dish-wise total
    if (currentY > 220) {
      doc.addPage();
      currentY = 20;
    }

    doc.setFontSize(14);
    doc.setFont(undefined, "bold");
    doc.text("ALL RESTAURANTS - DISH WISE TOTAL", 14, currentY);

    const grandTotalRows = Object.entries(allDishTotals).map(
      ([dishName, total]) => [
        dishName,
        total.quantity,
        formatWeight(total.weight),
      ],
    );

    const grandTotalQuantity = Object.values(allDishTotals).reduce(
      (sum, item) => sum + item.quantity,
      0,
    );

    const grandTotalWeight = Object.values(allDishTotals).reduce(
      (sum, item) => sum + item.weight,
      0,
    );

    grandTotalRows.push([
      "GRAND TOTAL",
      grandTotalQuantity,
      formatWeight(grandTotalWeight),
    ]);

    autoTable(doc, {
      startY: currentY + 5,
      head: [["Dish Name", "Total Quantity", "Total Weight"]],
      body: grandTotalRows,
      theme: "grid",
      styles: {
        fontStyle: "bold",
        fontSize: 10,
        cellPadding: 1.5,
      },
      headStyles: {
        fillColor: [25, 110, 75],
      },
      didParseCell: (data) => {
        if (
          data.section === "body" &&
          data.row.index === grandTotalRows.length - 1
        ) {
          data.cell.styles.fontStyle = "bold";
          data.cell.styles.fillColor = [220, 240, 225];
        }
      },
      margin: {
        left: 14,
        right: 14,
      },
    });

    // Additional Calculation table - only once at the bottom
    let additionalY = doc.lastAutoTable.finalY + 15;

    if (additionalY > 230) {
      doc.addPage();
      additionalY = 20;
    }

    doc.setFontSize(13);
    doc.setFont(undefined, "bold");
    doc.text("ADDITIONAL CALCULATION", 14, additionalY);

    autoTable(doc, {
      startY: additionalY + 5,
      head: [
        ["Items", "Weight", "Ratio", "Total Weight", "Rate", "Total Amount"],
      ],
      body: [
        ["Skin Less", "", "", "", "", ""],
        ["Bone Less", "", "", "", "", ""],
        ["Grill", "", "", "", "", ""],
        ["Wings", "", "", "", "", ""],
      ],
      theme: "grid",
      styles: {
        fontSize: 9,
         fontStyle: "bold",
        cellPadding: 1.5,
        halign: "center",
      },
      headStyles: {
        fillColor: [40, 70, 110],
        fontStyle: "bold",
        halign: "center",
      },
      columnStyles: {
        0: { cellWidth: 32, halign: "left" },
        1: { cellWidth: 25 },
        2: { cellWidth: 20 },
        3: { cellWidth: 30 },
        4: { cellWidth: 20 },
        5: { cellWidth: 40 },
      },
      margin: {
        left: 14,
        right: 14,
      },
    });

    doc.save(`Daily-Order-${orderDate}.pdf`);
  };

  return (
    <div className="container-fluid py-3">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h3 className="fw-bold mb-1">Create Daily Order</h3>
          <p className="text-muted mb-0">
            Add multiple hotels to one daily order.
          </p>
        </div>

        <div>
          <label className="form-label fw-semibold">Order Date</label>
          <input
            type="date"
            className="form-control"
            value={orderDate}
            onChange={(e) => setOrderDate(e.target.value)}
          />
        </div>
      </div>

      {/* Hotel Selection */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-3 p-md-4">
          <h5 className="fw-bold mb-3">Select Hotel</h5>

          <select
            className="form-select mb-4"
            value={selectedHotel}
            onChange={(e) => {
              setSelectedHotel(e.target.value);
              setDishEntries({});
            }}
          >
            <option value="">Choose a hotel</option>

            {availableHotels.map((item, i) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {hotel && (
            <>
              <h6 className="fw-bold mb-3">{hotel} - Dish Details</h6>

              <div className="table-responsive">
                <table className="table table-sm table-bordered align-middle">
                  <thead className="table-light">
                    <tr>
                      <th style={{verticalAlign:"center",paddingInline:"6px"}}>Dish Name</th>
                      <th style={{ minWidth: "60px",verticalAlign:"center",paddingInline:"6px" }}>Quantity</th>
                      <th style={{ minWidth: "160px",verticalAlign:"center",paddingInline:"6px" }}>Weight</th>
                    </tr>
                  </thead>

                  <tbody>
                    {dishes.map((dish) => (
                      <tr key={dish}>
                        <td className="fw-semibold text-nowrap" style={{fontSize:"14px",paddingInline:"6px",}}>{dish}</td>

                        <td>
                          <input
                          style={{fontSize:"14px",}}
                            type="number"
                            min="0"
                            step="1"
                            className="form-control"
                            placeholder="Quantity"
                            value={dishEntries[dish]?.quantity ?? ""}
                            onChange={(e) =>
                              handleDishChange(dish, "quantity", e.target.value)
                            }
                          />
                        </td>

                        <td>
                          <div className="d-flex gap-2">
                            <input
                            style={{fontSize:"14px",}}
                              type="number"
                              min="0"
                              step="0.001"
                              className="form-control"
                              placeholder="Weight"
                              value={dishEntries[dish]?.weight ?? ""}
                              onChange={(e) =>
                                handleDishChange(dish, "weight", e.target.value)
                              }
                            />

                            <select
                              className="form-select"
                              style={{ minWidth: "70px", fontSize:"14px", }}
                              value={dishEntries[dish]?.unit || "kg"}
                              onChange={(e) =>
                                handleDishChange(dish, "unit", e.target.value)
                              }
                            >
                              <option value="kg">Kg</option>
                              <option value="gram">Gram</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                className="btn btn-primary w-100 mt-3"
                onClick={addHotelToOrder}
              >
                Add This Hotel to Daily Order
              </button>
            </>
          )}

          {availableHotels.length === 0 && !hotel && (
            <p className="text-success mb-0">
              All available hotels have been added.
            </p>
          )}
        </div>
      </div>

      {/* Combined Order Preview */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-3 p-md-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <div>
              <h5 className="fw-bold mb-1">Daily Order Summary</h5>
              <small className="text-muted">
                {addedHotels.length} hotel(s) added
              </small>
            </div>

            <button
              className="btn btn-success"
              onClick={generatePDF}
              disabled={addedHotels.length === 0}
            >
              Download PDF
            </button>
          </div>

          {addedHotels.length === 0 ? (
            <div className="text-center text-muted py-5">
              No hotels added yet.
            </div>
          ) : (
            addedHotels.map((item, index) => (
              <div className="border rounded p-3 mb-3" key={item.hotelId}>
                <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
                  <h6 className="fw-bold mb-0">
                    {index + 1}. {item.hotelName}
                  </h6>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeHotel(item.hotelId)}
                  >
                    Remove
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="table table-sm table-bordered mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Dish</th>
                        <th>Quantity</th>
                        <th>Weight</th>
                      </tr>
                    </thead>

                    <tbody>
                      {item.items.map((dish, i) => (
                        <tr key={i}>
                          <td>{dish.dishName}</td>
                          <td>{dish.quantity}</td>
                          <td>
                            {dish.weight} {dish.unit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
