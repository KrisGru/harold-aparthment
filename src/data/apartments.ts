export const apartments =
	[
		{
			id: "krakow1",
			name: "Golden Green Apartment",
			location:
				"ul. Borelowskiego-Lelewela 14, Kraków",
			coordinates:
				[
					50.0565,
					19.945,
				] as [
					number,
					number
				],
			color:
				"#10B981", // green
			nearestAttractions:
				[
					"rynek-glowny",
					"wawel",
					"kazimierz",
				], // Slugs of nearest attractions
		},
		{
			id: "krakow2",
			name: "Wawel Crown Apartment",
			location:
				"ul. Bogusławskiego 10, Kraków",
			coordinates:
				[
					50.0647,
					19.935,
				] as [
					number,
					number
				],
			color:
				"#8B5CF6", // purple
			nearestAttractions:
				[
					"rynek-glowny",
					"kazimierz",
				],
		},
		{
			id: "wieliczka",
			name: "Garden Residence",
			location:
				"Janowice 47, k. Wieliczki",
			coordinates:
				[
					49.975,
					20.08,
				] as [
					number,
					number
				],
			color:
				"#9b4b00ff", // brown
			nearestAttractions:
				[
					"kopalnia-soli",
				],
		},
	];
